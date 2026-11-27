import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Animated,
  StatusBar,
  Platform,
  TextInput,
  useWindowDimensions,
  ImageSourcePropType,
} from "react-native";

/* ------------------------------------------------------------------ */
/*  TIPOS                                                              */
/* ------------------------------------------------------------------ */
type Section = "home" | "about" | "skills" | "projects" | "contact";

type Project = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  image: ImageSourcePropType;
  demo?: string; // página publicada (opcional)
  url: string; // repositorio de GitHub
};

/* ------------------------------------------------------------------ */
/*  DATOS (edita aquí tus enlaces y proyectos)                         */
/* ------------------------------------------------------------------ */
const PERSONA = {
  nombre: "Ariel Sanchez Hernandez",
  profesion: "Estudiante de la UTLD · Desarrollador Front-End",
  descripcion:
    "Estudiante de la UTLD apasionado por la tecnología y el desarrollo web y móvil. Me gusta crear interfaces limpias, responsivas y fáciles de usar.",
  correo: "arielsanhdz@gmail.com",
  ubicacion: "Lerdo, Durango, México",
  github: "https://github.com/tu-usuario", // <-- cambia por tu GitHub
  linkedin: "https://www.linkedin.com/in/tu-usuario", // <-- cambia por tu LinkedIn
};

const SKILL_GROUPS: { title: string; items: string[] }[] = [
  { title: "Front-End", items: ["HTML", "CSS (BEM)", "Flexbox", "Diseño responsivo"] },
  { title: "Móvil", items: ["React Native", "TypeScript", "JavaScript", "Expo"] },
  { title: "Diseño", items: ["Figma"] },
];

const PROJECTS: Project[] = [
  {
    id: "instagram",
    name: "Instagram (tilin.gato)",
    description:
      "Réplica de un perfil de Instagram con edición de perfil, configuración, historias destacadas y publicación de nuevas fotos con comentarios.",
    technologies: ["HTML", "CSS", "JavaScript"],
    image: require("./images/instagram.png"),
    demo: "https://bolillon.github.io/instagram/",
    url: "https://github.com/bolillon/instagram", // verifica que el repo se llame así
  },
  {
    id: "animepage",
    name: "Anime Page",
    description:
      "Sitio web de anime basado en una plantilla de Colorlib que edité y adapté: portada, categorías, tendencias, blog y páginas de registro e inicio de sesión.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    image: require("./images/animepage.png"),
    demo: "https://bolillon.github.io/animepage/",
    url: "https://github.com/bolillon/animepage", // verifica que el repo se llame así
  },
  {
    id: "worldmap",
    name: "World Map",
    description:
      "Mapa interactivo con video de fondo: permite moverse a coordenadas, guardar marcadores con íconos y consultar el clima del lugar seleccionado.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    image: require("./images/worldmap.png"),
    demo: "https://bolillon.github.io/WorldMap/",
    url: "https://github.com/bolillon/WorldMap", // verifica que el repo se llame así
  },
  {
    id: "circle",
    name: "Circle - Landing Page",
    description:
      "Página responsiva creada a partir de un diseño en Figma, con metodología BEM, propiedades personalizadas de CSS y maquetación con Flexbox.",
    technologies: ["HTML", "CSS", "Flexbox", "BEM"],
    image: { uri: "https://placehold.co/600x350/1a1d2b/8b5cf6?text=Circle" },
    url: "https://github.com/tu-usuario", // <-- enlace a tu repo
  },
  {
    id: "finanzas",
    name: "Plataforma de Gastos, Compras y Finanzas",
    description:
      "Plataforma web para administrar gastos, compras y finanzas, desarrollada durante mis estadías.",
    technologies: ["Desarrollo web"],
    image: { uri: "https://placehold.co/600x350/1a1d2b/22d3ee?text=Finanzas" },
    url: "https://github.com/tu-usuario", // <-- enlace a tu repo
  },
  {
    id: "profolio",
    name: "ProFolio",
    description:
      "Aplicación móvil de portafolio profesional para presentar información personal, habilidades, proyectos y datos de contacto.",
    technologies: ["React Native", "TypeScript", "Expo"],
    image: { uri: "https://placehold.co/600x350/1a1d2b/a78bfa?text=ProFolio" },
    url: "https://github.com/tu-usuario", // <-- enlace a este repo
  },
  // EJERCICIO 1: nuevo proyecto
  {
    id: "4",
    name: "Profolio App",
    description: "Aplicación desarrollada durante el curso de desarrollo móvil.",
    technologies: ["React Native", "TypeScript"],
    image: require("./images/profolio.png"),
    url: "https://github.com/tu-usuario/profolio", // <-- pon aquí el enlace real de tu repo
  },
];

const MENU: { section: Section; icon: string; label: string }[] = [
  { section: "home", icon: "🏠", label: "Inicio" },
  { section: "about", icon: "👤", label: "Sobre mí" },
  { section: "skills", icon: "⚙️", label: "Habilidades" },
  { section: "projects", icon: "📁", label: "Proyectos" },
  { section: "contact", icon: "✉️", label: "Contacto" },
];

/* ------------------------------------------------------------------ */
/*  COLORES                                                            */
/* ------------------------------------------------------------------ */
const COLORS = {
  bg: "#0a0b10",
  surface: "#13151f",
  surfaceAlt: "#1a1d2b",
  border: "#262a3d",
  text: "#f1f5f9",
  muted: "#94a3b8",
  accent: "#8b5cf6",
  accentSoft: "#c4b5fd",
  accent2: "#22d3ee",
};

const TOP_SPACE =
  Platform.OS === "android" ? (StatusBar.currentHeight ?? 24) + 6 : 54;

/* ------------------------------------------------------------------ */
/*  COMPONENTE PRINCIPAL                                               */
/* ------------------------------------------------------------------ */
export default function App() {
  const [menuVisible, setMenuVisible] = React.useState(false);
  const [selectedSection, setSelectedSection] = React.useState<Section>("home");
  const [selectedProject, setSelectedProject] = React.useState<string | null>(null);

  // EJERCICIO 2: buscador
  const [search, setSearch] = React.useState("");
  const filteredProjects = PROJECTS.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  // EJERCICIO 3: diseño responsivo
  const { width, height } = useWindowDimensions(); // se actualiza al rotar o redimensionar
  const isLandscape = width > height;
  const GAP = 14;
  const PADDING = 16;
  const MAX_WIDTH = 1200;
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  const contentWidth = Math.min(width, MAX_WIDTH) - PADDING * 2;
  const cardWidth = Math.floor((contentWidth - GAP * (columns - 1)) / columns);
  const heroRow = width >= 700;
  const photoSize = isLandscape && !heroRow ? 100 : 130;

  // Animación del menú lateral
  const menuAnimation = React.useRef(new Animated.Value(-280)).current;

  React.useEffect(() => {
    Animated.timing(menuAnimation, {
      toValue: menuVisible ? 0 : -280,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [menuVisible]);

  // Navegación
  const navigate = (section: Section) => {
    setSelectedSection(section);
    setSelectedProject(null);
    setMenuVisible(false);
  };

  // Abrir enlaces externos
  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.log("No se pudo abrir el enlace:", error);
    }
  };

  /* ---------------- Piezas reutilizables ---------------- */
  const renderChips = (items: string[]) => (
    <View style={styles.chips}>
      {items.map((item) => (
        <View key={item} style={styles.chip}>
          <Text style={styles.chipText}>{item}</Text>
        </View>
      ))}
    </View>
  );

  const renderProjectCard = (project: Project) => (
    <TouchableOpacity
      key={project.id}
      style={[styles.projectCard, { width: cardWidth }]}
      activeOpacity={0.85}
      onPress={() => setSelectedProject(project.id)}
    >
      <Image
        source={project.image}
        style={[styles.projectThumb, { height: columns === 1 ? 170 : 140 }]}
      />
      <View style={styles.projectInfo}>
        <Text style={styles.projectName}>{project.name}</Text>
        <Text style={styles.projectDescription} numberOfLines={3}>
          {project.description}
        </Text>
        {renderChips(project.technologies)}
        <Text style={styles.link}>Ver detalles →</Text>
      </View>
    </TouchableOpacity>
  );

  /* ---------------- Secciones ---------------- */
  const renderHome = () => (
    <View style={styles.stack}>
      <View style={[styles.hero, heroRow && styles.heroRow]}>
        <View style={styles.glowOne} />
        <View style={styles.glowTwo} />

        <View style={styles.photoRing}>
          <Image
            source={require("./images/fotogato.jpg")}
            style={{ width: photoSize, height: photoSize, borderRadius: photoSize / 2 }}
            resizeMode="cover"
          />
        </View>

        <View style={heroRow ? styles.heroTextWide : styles.heroTextNarrow}>
          <Text style={[styles.name, heroRow && { textAlign: "left" }]}>{PERSONA.nombre}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{PERSONA.profesion}</Text>
          </View>
          <Text style={[styles.heroDescription, heroRow && { textAlign: "left" }]}>
            {PERSONA.descripcion}
          </Text>

          <View style={[styles.heroButtons, heroRow && styles.heroButtonsRow]}>
            <TouchableOpacity
              style={[styles.primaryButton, heroRow && styles.buttonGrow]}
              onPress={() => navigate("projects")}
            >
              <Text style={styles.primaryButtonText}>Ver mis proyectos</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.secondaryButton, heroRow && styles.buttonGrow]}
              onPress={() => navigate("contact")}
            >
              <Text style={styles.secondaryButtonText}>Contáctame</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>TECNOLOGÍAS</Text>
        {renderChips(["HTML", "CSS", "JavaScript", "TypeScript", "React Native"])}
      </View>

      <Text style={[styles.sectionLabel, styles.outsideLabel]}>PROYECTOS DESTACADOS</Text>
      <View style={styles.grid}>{PROJECTS.slice(0, 3).map(renderProjectCard)}</View>
    </View>
  );

  const renderAbout = () => (
    <View style={styles.stack}>
      <View style={styles.card}>
        <Text style={styles.sectionLabel}>SOBRE MÍ</Text>
        <Text style={styles.paragraph}>{PERSONA.descripcion}</Text>
        <Text style={styles.paragraph}>
          Además del desarrollo, me interesan las matemáticas, los videojuegos y la
          tecnología en general.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionLabel}>INFORMACIÓN</Text>
        {[
          { icon: "🎓", label: "Estudios", value: "Estudiante en la UTLD" },
          { icon: "📍", label: "Ubicación", value: PERSONA.ubicacion },
          { icon: "📧", label: "Correo", value: PERSONA.correo },
        ].map((row, index, arr) => (
          <View
            key={row.label}
            style={[styles.infoRow, index === arr.length - 1 && { marginBottom: 0 }]}
          >
            <View style={styles.iconBox}>
              <Text style={styles.icon}>{row.icon}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoLabel}>{row.label}</Text>
              <Text style={styles.infoValue}>{row.value}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderSkills = () => (
    <View style={styles.grid}>
      {SKILL_GROUPS.map((group) => (
        <View key={group.title} style={[styles.card, { width: cardWidth }]}>
          <Text style={styles.sectionLabel}>{group.title.toUpperCase()}</Text>
          {renderChips(group.items)}
        </View>
      ))}
    </View>
  );

  const renderProjects = () => (
    <View style={styles.stack}>
      <Text style={[styles.sectionLabel, styles.outsideLabel]}>MIS PROYECTOS</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar proyecto..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
        <TouchableOpacity style={styles.clearButton} onPress={() => setSearch("")}>
          <Text style={styles.clearButtonText}>✕ Limpiar</Text>
        </TouchableOpacity>
      </View>

      {filteredProjects.length === 0 ? (
        <Text style={styles.emptyText}>No se encontraron proyectos.</Text>
      ) : (
        <View style={styles.grid}>{filteredProjects.map(renderProjectCard)}</View>
      )}
    </View>
  );

  const renderProjectDetail = () => {
    const project = PROJECTS.find((item) => item.id === selectedProject);
    if (!project) return null;

    return (
      <View style={[styles.card, styles.detailCard]}>
        <TouchableOpacity style={styles.backButton} onPress={() => setSelectedProject(null)}>
          <Text style={styles.backText}>← Volver a proyectos</Text>
        </TouchableOpacity>

        <Image
          source={project.image}
          style={[styles.detailImage, { height: width >= 600 ? 300 : 190 }]}
        />
        <Text style={styles.detailTitle}>{project.name}</Text>
        <Text style={styles.paragraph}>{project.description}</Text>

        <Text style={[styles.sectionLabel, { marginTop: 18 }]}>TECNOLOGÍAS</Text>
        {renderChips(project.technologies)}

        {project.demo && (
          <TouchableOpacity
            style={[styles.primaryButton, { marginTop: 18 }]}
            onPress={() => openLink(project.demo as string)}
          >
            <Text style={styles.primaryButtonText}>Ver página en vivo</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.secondaryButton, { marginTop: 10 }]}
          onPress={() => openLink(project.url)}
        >
          <Text style={styles.secondaryButtonText}>Ver repositorio en GitHub</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderContact = () => (
    <View style={styles.card}>
      <Text style={styles.sectionLabel}>CONTACTO</Text>
      <Text style={[styles.paragraph, { marginBottom: 16 }]}>
        ¿Tienes un proyecto o quieres platicar? Escríbeme por cualquiera de estos medios.
      </Text>

      <TouchableOpacity
        style={styles.contactButton}
        onPress={() => openLink(`mailto:${PERSONA.correo}`)}
      >
        <Text style={styles.contactIcon}>✉️</Text>
        <Text style={styles.contactText}>Correo electrónico</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.contactButton} onPress={() => openLink(PERSONA.github)}>
        <Text style={styles.contactIcon}>💻</Text>
        <Text style={styles.contactText}>GitHub</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.contactButton} onPress={() => openLink(PERSONA.linkedin)}>
        <Text style={styles.contactIcon}>💼</Text>
        <Text style={styles.contactText}>LinkedIn</Text>
      </TouchableOpacity>
    </View>
  );

  // Decide qué pantalla mostrar
  const renderSection = () => {
    if (selectedProject) return renderProjectDetail();

    switch (selectedSection) {
      case "home":
        return renderHome();
      case "about":
        return renderAbout();
      case "skills":
        return renderSkills();
      case "projects":
        return renderProjects();
      case "contact":
        return renderContact();
      default:
        return <Text style={styles.paragraph}>Sección no encontrada</Text>;
    }
  };

  /* ---------------- Render principal ---------------- */
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      {/* ENCABEZADO */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ProFolio</Text>
        <TouchableOpacity style={styles.menuButton} onPress={() => setMenuVisible(!menuVisible)}>
          <Text style={styles.menuButtonText}>{menuVisible ? "✕" : "☰"}</Text>
        </TouchableOpacity>
      </View>

      {/* CONTENIDO */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentInner}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>{renderSection()}</View>
        <Text style={styles.footerText}>© 2026 {PERSONA.nombre}</Text>
      </ScrollView>

      {/* NAVEGACIÓN INFERIOR (fuera del ScrollView para que siempre se vea) */}
      <View style={styles.bottomNav}>
        {MENU.map((item) => {
          const active = selectedSection === item.section;
          return (
            <TouchableOpacity
              key={item.section}
              style={styles.tabItem}
              onPress={() => navigate(item.section)}
            >
              <Text style={[styles.tabIcon, active && styles.tabIconActive]}>{item.icon}</Text>
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{item.label}</Text>
              {active && <View style={styles.tabDot} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FONDO OSCURO DEL MENÚ */}
      {menuVisible && (
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
        />
      )}

      {/* MENÚ LATERAL ANIMADO */}
      <Animated.View
        style={[styles.drawer, { transform: [{ translateX: menuAnimation }] }]}
        pointerEvents={menuVisible ? "auto" : "none"}
      >
        <Text style={styles.drawerTitle}>ProFolio</Text>
        <Text style={styles.drawerSubtitle}>Mi espacio profesional</Text>
        <View style={styles.drawerDivider} />

        {MENU.map((item) => {
          const active = selectedSection === item.section;
          return (
            <TouchableOpacity
              key={item.section}
              style={[styles.menuItem, active && styles.menuItemActive]}
              onPress={() => navigate(item.section)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[styles.menuText, active && styles.menuTextActive]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </Animated.View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/*  ESTILOS                                                            */
/* ------------------------------------------------------------------ */
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.bg, paddingTop: TOP_SPACE },

  // Encabezado
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  headerTitle: { fontSize: 22, fontWeight: "800", color: COLORS.text, letterSpacing: 0.5 },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  menuButtonText: { fontSize: 20, color: COLORS.text },

  // Contenido
  content: { flex: 1 },
  contentInner: { padding: 16, paddingBottom: 30 },
  stack: { gap: 14 },
  footerText: { textAlign: "center", fontSize: 12, color: "#64748b", marginTop: 24 },

  // Hero
  hero: {
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  glowOne: {
    position: "absolute",
    top: -70,
    left: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: COLORS.accent,
    opacity: 0.2,
  },
  glowTwo: {
    position: "absolute",
    top: -40,
    right: -70,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: COLORS.accent2,
    opacity: 0.12,
  },
  photoRing: {
    padding: 4,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginBottom: 16,
  },
  photo: { width: 130, height: 130, borderRadius: 65 },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },
  badge: {
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "rgba(139,92,246,0.15)",
    borderWidth: 1,
    borderColor: "rgba(139,92,246,0.45)",
  },
  badgeText: { color: COLORS.accentSoft, fontSize: 12, fontWeight: "600", textAlign: "center" },
  heroDescription: {
    marginTop: 16,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.muted,
    textAlign: "center",
  },
  heroButtons: { width: "100%", gap: 10, marginTop: 22 },

  // Botones
  primaryButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryButtonText: { color: "#ffffff", fontSize: 14, fontWeight: "700", letterSpacing: 0.3 },
  secondaryButton: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surfaceAlt,
  },
  secondaryButtonText: { color: COLORS.text, fontSize: 14, fontWeight: "700" },

  // Tarjetas
  card: {
    backgroundColor: COLORS.surface,
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    color: COLORS.accent2,
    marginBottom: 14,
  },
  outsideLabel: { marginHorizontal: 4, marginBottom: 0 },
  paragraph: { fontSize: 14, lineHeight: 22, color: COLORS.muted, marginBottom: 10 },

  // Info
  infoRow: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: { fontSize: 18 },
  infoLabel: { fontSize: 12, color: COLORS.muted },
  infoValue: { fontSize: 15, color: COLORS.text, fontWeight: "600", marginTop: 2 },

  // Chips
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 7,
    paddingHorizontal: 13,
    borderRadius: 20,
  },
  chipText: { color: COLORS.text, fontSize: 12, fontWeight: "600" },

  // Proyectos
  projectCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  projectThumb: { width: "100%", height: 150 },
  projectInfo: { padding: 16, gap: 10 },
  projectName: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  projectDescription: { fontSize: 13, lineHeight: 20, color: COLORS.muted },
  link: { color: COLORS.accent2, fontSize: 13, fontWeight: "700" },

  // Detalle de proyecto
  backButton: { alignSelf: "flex-start", marginBottom: 16 },
  backText: { color: COLORS.accent2, fontSize: 14, fontWeight: "700" },
  detailImage: { width: "100%", height: 190, borderRadius: 14, marginBottom: 16 },
  detailTitle: { fontSize: 22, fontWeight: "800", color: COLORS.text, marginBottom: 10 },

  // Contacto
  contactButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
  },
  contactIcon: { fontSize: 20, marginRight: 12 },
  contactText: { color: COLORS.text, fontSize: 15, fontWeight: "600" },

  // Navegación inferior
  bottomNav: {
    flexDirection: "row",
    height: 72,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "space-around",
  },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  tabIcon: { fontSize: 20, opacity: 0.55 },
  tabIconActive: { opacity: 1 },
  tabText: { fontSize: 10, color: COLORS.muted, marginTop: 4 },
  tabTextActive: { color: COLORS.accentSoft, fontWeight: "700" },
  tabDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.accent,
    marginTop: 3,
  },

  // Menú lateral
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    zIndex: 9,
  },
  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 280,
    backgroundColor: COLORS.surface,
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    paddingTop: TOP_SPACE + 20,
    paddingHorizontal: 18,
    zIndex: 10,
    elevation: 12,
  },
  drawerTitle: { fontSize: 26, fontWeight: "800", color: COLORS.text },
  drawerSubtitle: { fontSize: 13, color: COLORS.muted, marginTop: 4, marginBottom: 20 },
  drawerDivider: { height: 1, backgroundColor: COLORS.border, marginBottom: 14 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderRadius: 12,
    marginBottom: 4,
  },
  menuItemActive: { backgroundColor: "rgba(139,92,246,0.18)" },
  menuIcon: { fontSize: 18, marginRight: 12 },
  menuText: { fontSize: 15, color: COLORS.muted, fontWeight: "500" },
  menuTextActive: { color: COLORS.text, fontWeight: "700" },

  // EJERCICIO 2: buscador
  searchRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  searchInput: {
    flex: 1,
    height: 46,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    fontSize: 14,
  },
  clearButton: {
    height: 46,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: COLORS.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  clearButtonText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  emptyText: { color: COLORS.muted, textAlign: "center", fontSize: 15, marginTop: 20 },

  // EJERCICIO 3: responsivo
  page: { width: "100%", maxWidth: 1200, alignSelf: "center" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 14 },
  heroRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 32,
    paddingHorizontal: 32,
  },
  heroTextNarrow: { alignItems: "center", width: "100%" },
  heroTextWide: { flex: 1, alignItems: "flex-start" },
  heroButtonsRow: { flexDirection: "row" },
  buttonGrow: { flex: 1 },
  detailCard: { width: "100%", maxWidth: 800, alignSelf: "center" },
});