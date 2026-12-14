import { useEffect, useState, type ReactNode } from "react";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
import { useSignInWithEmailPassword } from "@convex-dev/auth/methods/email-password/react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import {
  Compass,
  Heart,
  MessageCircle,
  Bell,
  UserRound,
  ShieldCheck,
  MapPin,
  GraduationCap,
  SlidersHorizontal,
  X,
  Check,
  ArrowLeft,
  ArrowRight,
  Sun,
  Moon,
  LogOut,
  Mail,
  LockKeyhole,
  ChevronRight,
  Camera,
} from "lucide-react";
import "./App.css";

const municipalities = [
  "Villa Tunari",
  "Shinahota",
  "Chimoré",
  "Puerto Villarroel",
  "Entre Ríos",
];

const interestOptions = [
  "Música",
  "Deportes",
  "Viajes",
  "Gastronomía",
  "Cine y series",
  "Tecnología",
  "Videojuegos",
  "Baile",
  "Lectura",
  "Naturaleza",
  "Fotografía",
  "Arte",
  "Estudios",
  "Emprendimiento",
  "Vida nocturna",
  "Actividades al aire libre",
];

type Page = "discover" | "activity" | "matches" | "messages" | "profile";

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`logo ${compact ? "logo--compact" : ""}`} aria-label="AMORA">
      <span className="logo-mark"><Heart size={compact ? 17 : 20} fill="currentColor" /></span>
      {!compact && <span>AMORA</span>}
    </div>
  );
}

function AuthScreen({ onEnterDemo }: { onEnterDemo: () => void }) {
  const { signIn: signInWithPassword } = useSignInWithEmailPassword(api.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submitPassword() {
    setBusy(true);
    setError("");
    try {
      const result = await signInWithPassword({ email, password });
      if (result.status === "error") setError("Correo o contraseña incorrectos.");
    } catch {
      setError("No se pudo completar la acción. Revisa tus datos y la configuración de Convex.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-visual">
        <Logo />
        <div className="auth-visual-copy">
          <span className="eyebrow">Conexiones reales del Trópico</span>
          <h1>Encuentra a alguien que también te haga sentir <em>en casa.</em></h1>
          <p>Conoce personas de tu región, comparte intereses y empieza una conversación auténtica.</p>
        </div>
        <div className="auth-region"><MapPin size={16} /> Villa Tunari · Chimoré · Entre Ríos y más</div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <span className="auth-kicker">Bienvenida de nuevo</span>
          <h2>Iniciar sesión</h2>
          <p className="auth-subtitle">Retoma las conversaciones que te esperan.</p>
          <p className="auth-test-note">El registro de nuevas cuentas está temporalmente pausado mientras configuramos el envío seguro de correos.</p>

          <label className="field">
            <span>Correo electrónico</span>
            <div className="input-wrap"><Mail size={17} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.com" /></div>
          </label>
          <label className="field">
            <span>Contraseña</span>
            <div className="input-wrap"><LockKeyhole size={17} /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Mínimo 10 caracteres" /></div>
          </label>

          {error && <div className="form-error">{error}</div>}
          <button
            className="primary-button"
            type="button"
            disabled={busy || !email || password.length < 10}
            onClick={() => void submitPassword()}
          >
            {busy ? "Procesando..." : "Iniciar sesión"}
          </button>
          <button className="secondary-button demo-button" type="button" onClick={onEnterDemo}>
            Ver demo con datos ficticios
          </button>
        </div>
      </section>
    </main>
  );
}

const emptyProfile = {
  name: "",
  birthDate: "",
  gender: "",
  seeking: [] as string[],
  municipality: "",
  locality: "",
  institution: "",
  faculty: "",
  career: "",
  academicYear: "",
  activity: "",
  interests: [] as string[],
  bio: "",
};

function Onboarding() {
  const saveProfile = useMutation(api.profiles.save);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(emptyProfile);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const set = (key: keyof typeof emptyProfile, value: string | string[]) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function finish() {
    setSaving(true);
    setError("");
    try {
      await saveProfile(form);
      window.location.reload();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo guardar el perfil.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="onboarding">
      <header className="onboarding-header"><Logo /><span>Paso {step} de 4</span></header>
      <div className="progress"><span style={{ width: `${step * 25}%` }} /></div>
      <section className="onboarding-card">
        {step === 1 && (
          <>
            <span className="step-icon"><UserRound /></span>
            <h1>Cuéntanos sobre ti</h1>
            <p>La información básica ayuda a encontrar conexiones compatibles.</p>
            <div className="form-grid">
              <label className="field"><span>Nombre visible</span><input value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Tu nombre" /></label>
              <label className="field"><span>Fecha de nacimiento</span><input type="date" value={form.birthDate} onChange={(e) => set("birthDate", e.target.value)} /></label>
              <label className="field"><span>Género</span><select value={form.gender} onChange={(e) => set("gender", e.target.value)}><option value="">Seleccionar</option><option>Mujer</option><option>Hombre</option><option>No binario</option><option>Otro</option></select></label>
              <label className="field"><span>Municipio</span><select value={form.municipality} onChange={(e) => set("municipality", e.target.value)}><option value="">Seleccionar</option>{municipalities.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="field field--wide"><span>Localidad</span><input value={form.locality} onChange={(e) => set("locality", e.target.value)} placeholder="Ej. Villa 3 de Mayo" /></label>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <span className="step-icon"><GraduationCap /></span>
            <h1>Educación y actividad</h1>
            <p>Es opcional, pero puede ayudarte a encontrar personas con intereses similares.</p>
            <div className="form-grid">
              <label className="field"><span>Institución</span><input value={form.institution} onChange={(e) => set("institution", e.target.value)} placeholder="Universidad o instituto" /></label>
              <label className="field"><span>Carrera o área</span><input value={form.career} onChange={(e) => set("career", e.target.value)} placeholder="Ej. Ingeniería" /></label>
              <label className="field"><span>Facultad</span><input value={form.faculty} onChange={(e) => set("faculty", e.target.value)} /></label>
              <label className="field"><span>Semestre o año</span><input value={form.academicYear} onChange={(e) => set("academicYear", e.target.value)} /></label>
              <label className="field field--wide"><span>Actualmente</span><select value={form.activity} onChange={(e) => set("activity", e.target.value)}><option value="">Seleccionar</option><option>Estudio</option><option>Trabajo</option><option>Estudio y trabajo</option><option>Otra actividad</option></select></label>
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <span className="step-icon"><SlidersHorizontal /></span>
            <h1>¿Qué te interesa?</h1>
            <p>Selecciona al menos tres temas que formen parte de tu vida.</p>
            <div className="interest-grid">
              {interestOptions.map((interest) => (
                <button
                  type="button"
                  key={interest}
                  className={form.interests.includes(interest) ? "interest-chip active" : "interest-chip"}
                  onClick={() => set("interests", form.interests.includes(interest) ? form.interests.filter((item) => item !== interest) : [...form.interests, interest])}
                >
                  {interest}
                  {form.interests.includes(interest) && <Check size={14} />}
                </button>
              ))}
            </div>
          </>
        )}
        {step === 4 && (
          <>
            <span className="step-icon"><Camera /></span>
            <h1>Tu presentación</h1>
            <p>Escribe una descripción auténtica. Podrás subir fotos desde tu perfil.</p>
            <label className="field field--wide">
              <span>Biografía</span>
              <textarea maxLength={500} value={form.bio} onChange={(e) => set("bio", e.target.value)} placeholder="Cuéntales qué te gusta hacer, qué buscas y cómo te gusta compartir tu tiempo..." />
              <small>{form.bio.length}/500</small>
            </label>
          </>
        )}
        {error && <div className="form-error">{error}</div>}
        <div className="onboarding-actions">
          {step > 1 && <button className="secondary-button" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={18} /> Atrás</button>}
          {step < 4
            ? <button className="primary-button" type="button" disabled={step === 1 && (!form.name || !form.birthDate || !form.gender || !form.municipality)} onClick={() => setStep(step + 1)}>Continuar <ArrowRight size={18} /></button>
            : <button className="primary-button" type="button" disabled={saving || form.bio.trim().length < 20} onClick={() => void finish()}>{saving ? "Guardando..." : "Crear mi perfil"}</button>}
        </div>
      </section>
    </main>
  );
}

function Discover() {
  const profiles = useQuery(api.profiles.discover) ?? [];
  const like = useMutation(api.interactions.like);
  const pass = useMutation(api.interactions.pass);
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const profile = profiles[index];

  async function action(kind: "like" | "pass") {
    if (!profile || busy) return;
    setBusy(true);
    try {
      if (kind === "like") await like({ toUserId: profile.userId });
      else await pass({ toUserId: profile.userId });
      setIndex((current) => current + 1);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page-content discover-page">
      <header className="page-header">
        <div><span className="eyebrow">Tu región</span><h1>Descubrir</h1></div>
        <button className="icon-button" type="button" aria-label="Filtros"><SlidersHorizontal size={20} /></button>
      </header>
      {profile ? (
        <section className="profile-discovery">
          <article className="discovery-card">
            <div className="discovery-photo">
              {profile.photos.length ? null : <div className="photo-placeholder"><UserRound size={74} /><span>Sin fotografía publicada</span></div>}
              <div className="photo-overlay" />
              <div className="card-info">
                <h2>{profile.name} <span>•</span></h2>
                <p><MapPin size={15} /> {profile.municipality}</p>
                {profile.career && <p><GraduationCap size={15} /> {profile.career}</p>}
              </div>
            </div>
            <div className="card-details">
              <p>{profile.bio}</p>
              <div className="tag-row">              {profile.interests.slice(0, 5).map((interest: string) => <span key={interest}>{interest}</span>)}</div>
            </div>
          </article>
          <div className="action-row">
            <button className="round-action pass" type="button" onClick={() => void action("pass")} disabled={busy} aria-label="Pasar"><X size={26} /></button>
            <button className="round-action like" type="button" onClick={() => void action("like")} disabled={busy} aria-label="Me gusta"><Heart size={27} fill="currentColor" /></button>
          </div>
        </section>
      ) : (
        <section className="empty-state">
          <span><Compass size={30} /></span>
          <h2>Aún no hay perfiles disponibles</h2>
          <p>Los perfiles compatibles aparecerán aquí cuando haya usuarios activos en tu región.</p>
        </section>
      )}
    </div>
  );
}

function EmptyPage({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="page-content">
      <header className="page-header"><div><span className="eyebrow">AMORA</span><h1>{title}</h1></div></header>
      <section className="empty-state">
        <span>{icon}</span>
        <h2>{title}</h2>
        <p>{text}</p>
      </section>
    </div>
  );
}

const demoProfiles = [
  {
    userId: "demo-1",
    name: "María, 24",
    municipality: "Villa Tunari",
    career: "Turismo",
    bio: "Disfruto conocer lugares nuevos, la música y las tardes tranquilas.",
    interests: ["Naturaleza", "Música", "Viajes", "Gastronomía"],
    photos: [],
  },
  {
    userId: "demo-2",
    name: "Andrés, 26",
    municipality: "Chimoré",
    career: "Agronomía",
    bio: "Me gusta el deporte, aprender cosas nuevas y compartir con amigos.",
    interests: ["Deportes", "Naturaleza", "Tecnología"],
    photos: [],
  },
  {
    userId: "demo-3",
    name: "Lucía, 23",
    municipality: "Shinahota",
    career: "Diseño",
    bio: "Fan de la fotografía, el arte y descubrir cafeterías locales.",
    interests: ["Fotografía", "Arte", "Cine y series"],
    photos: [],
  },
];

function DemoDiscover() {
  const [index, setIndex] = useState(0);
  const profile = demoProfiles[index];

  return (
    <div className="page-content discover-page">
      <header className="page-header">
        <div><span className="eyebrow">Perfiles de ejemplo</span><h1>Descubrir</h1></div>
        <button className="icon-button" type="button" aria-label="Filtros de demostración" disabled><SlidersHorizontal size={20} /></button>
      </header>
      {profile ? (
        <section className="profile-discovery">
          <article className="discovery-card">
            <div className="discovery-photo">
              <div className="photo-placeholder"><UserRound size={74} /><span>Foto de ejemplo</span></div>
              <div className="photo-overlay" />
              <div className="card-info">
                <h2>{profile.name} <span>•</span></h2>
                <p><MapPin size={15} /> {profile.municipality}</p>
                <p><GraduationCap size={15} /> {profile.career}</p>
              </div>
            </div>
            <div className="card-details">
              <p>{profile.bio}</p>
              <div className="tag-row">{profile.interests.map((interest) => <span key={interest}>{interest}</span>)}</div>
            </div>
          </article>
          <div className="action-row">
            <button className="round-action pass" type="button" onClick={() => setIndex((current) => current + 1)} aria-label="Pasar perfil de ejemplo"><X size={26} /></button>
            <button className="round-action like" type="button" onClick={() => setIndex((current) => current + 1)} aria-label="Me gusta perfil de ejemplo"><Heart size={27} fill="currentColor" /></button>
          </div>
        </section>
      ) : (
        <section className="empty-state">
          <span><Compass size={30} /></span>
          <h2>Fin de los perfiles de ejemplo</h2>
          <p>Sal de la demo y vuelve a entrar para verlos otra vez.</p>
        </section>
      )}
    </div>
  );
}

function DemoProfileSettings() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("amora-theme", next);
  }

  return (
    <div className="page-content">
      <header className="page-header"><div><span className="eyebrow">Cuenta de ejemplo</span><h1>Mi perfil</h1></div></header>
      <section className="settings-card">
        <div className="settings-profile">
          <div className="avatar"><UserRound /></div>
          <div><h2>Alex Demo</h2><p>Villa Tunari</p></div>
          <span className="eyebrow">Demo</span>
        </div>
        <div className="settings-list">
          <button type="button"><span><UserRound /> Información personal</span><ChevronRight /></button>
          <button type="button"><span><Camera /> Fotografías</span><ChevronRight /></button>
          <button type="button"><span><ShieldCheck /> Privacidad y seguridad</span><ChevronRight /></button>
          <button type="button" onClick={toggleTheme}><span>{theme === "dark" ? <Sun /> : <Moon />} Apariencia</span><strong>{theme === "dark" ? "Oscuro" : "Claro"}</strong></button>
        </div>
      </section>
    </div>
  );
}

function ProfileSettings() {
  const profile = useQuery(api.profiles.getMine);
  const { signOut } = useAuthActions();
  const [theme, setTheme] = useState(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("amora-theme", next);
  }

  return (
    <div className="page-content">
      <header className="page-header"><div><span className="eyebrow">Tu cuenta</span><h1>Mi perfil</h1></div></header>
      <section className="settings-card">
        <div className="settings-profile">
          <div className="avatar"><UserRound /></div>
          <div><h2>{profile?.name ?? "Perfil"}</h2><p>{profile?.municipality ?? "Sin municipio"}</p></div>
          <button className="secondary-button" type="button">Editar</button>
        </div>
        <div className="settings-list">
          <button type="button"><span><UserRound /> Información personal</span><ChevronRight /></button>
          <button type="button"><span><Camera /> Fotografías</span><ChevronRight /></button>
          <button type="button"><span><ShieldCheck /> Privacidad y seguridad</span><ChevronRight /></button>
          <button type="button" onClick={toggleTheme}><span>{theme === "dark" ? <Sun /> : <Moon />} Apariencia</span><strong>{theme === "dark" ? "Oscuro" : "Claro"}</strong></button>
        </div>
        <button className="logout-button" type="button" onClick={() => void signOut()}><LogOut size={18} /> Cerrar sesión</button>
      </section>
    </div>
  );
}

function AppShell({ demoMode = false, onExitDemo }: { demoMode?: boolean; onExitDemo?: () => void }) {
  const [page, setPage] = useState<Page>("discover");

  const nav = [
    { id: "discover" as Page, label: "Descubrir", icon: Compass },
    { id: "activity" as Page, label: "Actividad", icon: Heart },
    { id: "matches" as Page, label: "Matches", icon: Bell },
    { id: "messages" as Page, label: "Mensajes", icon: MessageCircle },
    { id: "profile" as Page, label: "Perfil", icon: UserRound },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Logo />
        <nav>
          {nav.map((item) => (
            <button key={item.id} type="button" className={page === item.id ? "active" : ""} onClick={() => setPage(item.id)}>
              <item.icon size={21} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="sidebar-security" type="button"><ShieldCheck size={18} /><span>Centro de seguridad</span></button>
      </aside>
      <main className="main-area">
        {demoMode && <div className="demo-banner" role="status"><span>Modo demo: perfiles ficticios. Las acciones no se guardan.</span><button type="button" onClick={onExitDemo}>Salir de demo</button></div>}
        {page === "discover" && (demoMode ? <DemoDiscover /> : <Discover />)}
        {page === "activity" && <EmptyPage icon={<Heart />} title="Actividad" text="Tus likes y actividad aparecerán aquí." />}
        {page === "matches" && <EmptyPage icon={<Heart />} title="Matches" text="Cuando dos personas se elijan, el match aparecerá aquí." />}
        {page === "messages" && <EmptyPage icon={<MessageCircle />} title="Mensajes" text="Tus conversaciones entre matches aparecerán aquí." />}
        {page === "profile" && (demoMode ? <DemoProfileSettings /> : <ProfileSettings />)}
      </main>
      <nav className="mobile-nav" aria-label="Navegación principal">
        {nav.map((item) => (
          <button key={item.id} type="button" className={page === item.id ? "active" : ""} onClick={() => setPage(item.id)}>
            <item.icon size={20} /><span>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function App() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const [demoMode, setDemoMode] = useState(false);
  const profile = useQuery(api.profiles.getMine, isAuthenticated && !demoMode ? {} : "skip");

  useEffect(() => {
    const saved = localStorage.getItem("amora-theme");
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);

  if (demoMode) return <AppShell demoMode onExitDemo={() => setDemoMode(false)} />;
  if (isLoading) {
    return <div className="loading-screen"><Logo /><div className="loading-ring" /></div>;
  }
  if (!isAuthenticated) return <AuthScreen onEnterDemo={() => setDemoMode(true)} />;
  if (profile === undefined) return <div className="loading-screen"><Logo /><div className="loading-ring" /></div>;
  if (profile === null) return <Onboarding />;
  return <AppShell />;
}
