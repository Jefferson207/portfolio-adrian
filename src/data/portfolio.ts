import {
  Bot,
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  GitBranch,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  ServerCog,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type IconType = LucideIcon

export const professionalExperienceStartYear = 2022
export const professionalExperienceYears = Math.max(
  new Date().getFullYear() - professionalExperienceStartYear,
  0,
)

export const profile = {
  name: 'Jefferson Adrian Perales Chavez',
  role: 'Full Stack Developer',
  location: 'Lima, Perú',
  email: 'japch2019@gmail.com',
  phone: '+51 963515908',
  linkedin: 'https://www.linkedin.com/in/adrian-perales-/',
  github: 'https://github.com/japch2019',
  whatsapp: 'https://wa.me/51963515908',
  avatar: '/avatar-jefferson-adrian.png',
}

export const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Stack', href: '#stack' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'IA', href: '#ia' },
  { label: 'Contacto', href: '#contacto' },
]

export const heroStats = [
  { value: `${professionalExperienceYears}+`, label: 'años de experiencia' },
  { value: '4', label: 'empresas' },
  { value: '20+', label: 'proyectos' },
  { value: 'AWS & IA', label: 'cloud e innovación' },
]

export const coreStack = [
  'Java',
  'Spring Boot',
  'JavaScript',
  'TypeScript',
  'Python',
  'React',
  'Node.js',
  'AWS',
  'IA Generativa',
]

export const skillGroups = [
  {
    title: 'Lenguajes',
    icon: Code2,
    items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C#', 'PHP'],
  },
  {
    title: 'Frontend',
    icon: TerminalSquare,
    items: ['React', 'Next.js', 'HTML5', 'CSS3', 'Material UI', 'UX aplicado'],
  },
  {
    title: 'Backend',
    icon: ServerCog,
    items: ['Spring Boot', 'Node.js', 'NestJS', 'FastAPI', 'Laravel', 'APIs REST'],
  },
  {
    title: 'Cloud',
    icon: Cloud,
    items: ['AWS Lambda', 'API Gateway', 'S3', 'DynamoDB', 'Step Functions', 'SQS', 'SNS', 'CloudWatch'],
  },
  {
    title: 'Bases de datos',
    icon: Database,
    items: ['PostgreSQL', 'Oracle', 'SQL Server', 'MySQL', 'DynamoDB'],
  },
  {
    title: 'DevOps',
    icon: GitBranch,
    items: ['Docker', 'Kubernetes', 'Jenkins', 'Argo CD', 'Azure DevOps', 'Bamboo', 'Bitbucket'],
  },
  {
    title: 'Inteligencia Artificial',
    icon: BrainCircuit,
    items: ['IA Generativa', 'Prompt Engineering', 'OpenAI APIs', 'ChatGPT', 'GitHub Copilot', 'Automatización'],
  },
  {
    title: 'Arquitectura',
    icon: Layers3,
    items: ['Microservicios', 'Serverless', 'Clean Architecture', 'Arquitectura Hexagonal', 'SOLID', 'Eventos'],
  },
]

export const experiences = [
  {
    company: 'VALTX',
    role: 'Programador Backend',
    period: 'Enero 2026 - Marzo 2026',
    project: 'Core Bancario',
    summary:
      'Desarrollo de APIs REST y procesamiento transaccional para servicios bancarios.',
    achievements: [
      'APIs con Java 21 y Spring Boot.',
      'Integración con SQL Server y JPA/Hibernate.',
      'Despliegues CI/CD con Docker y Jenkins.',
    ],
    technologies: ['Java 21', 'Spring Boot', 'JPA/Hibernate', 'SQL Server', 'JUnit', 'Gradle', 'Docker', 'Jenkins', 'Argo CD'],
  },
  {
    company: 'INDRA',
    role: 'Systems Engineer',
    period: 'Junio 2025 - Diciembre 2025',
    project: 'Arquitectura Serverless Banca y Seguros',
    summary:
      'Implementación de microservicios y procesos serverless sobre AWS.',
    achievements: [
      'Lambda y Step Functions.',
      'Integración con SQS, SNS y DynamoDB.',
      'React + Node.js + TypeScript.',
    ],
    technologies: ['Java', 'Node.js', 'TypeScript', 'React', 'AWS Lambda', 'Step Functions', 'DynamoDB', 'SQS', 'SNS', 'API Gateway', 'CloudWatch'],
  },
  {
    company: 'AVATAR',
    role: 'Programador I',
    period: 'Agosto 2023 - Junio 2025',
    project: 'CRM Ecommerce',
    summary:
      'Desarrollo Full Stack para CRM ecommerce, integraciones cloud y arquitectura basada en eventos.',
    achievements: [
      'APIs REST con Node.js, NestJS y Spring Boot.',
      'Integraciones cloud con AWS Lambda y DynamoDB.',
      'Eventos con SQS, SNS y EventBridge.',
    ],
    technologies: ['Java', 'Spring Boot', 'React', 'Node.js', 'NestJS', 'TypeScript', 'AWS Lambda', 'DynamoDB', 'SQS', 'SNS', 'EventBridge', 'Kubernetes'],
  },
  {
    company: 'CANVIA',
    role: 'Analista Programador',
    period: 'Marzo 2022 - Junio 2023',
    project: 'Sistema Web Empresarial',
    summary:
      'Desarrollo de sistema web empresarial, servicios REST e integración con plataformas corporativas.',
    achievements: [
      'Servicios REST con Java 11 y Spring Boot.',
      'Frontend React para procesos internos.',
      'CI/CD con Azure DevOps y Bamboo.',
    ],
    technologies: ['Java 11', 'Spring Boot', 'React', 'Oracle', 'Docker', 'Kubernetes', 'Azure DevOps', 'Bamboo'],
  },
]

export const projects = [
  {
    name: 'Sistema Inmobiliaria',
    description:
      'Sistema de gestión inmobiliaria para administración de terrenos, clientes, ventas y seguimiento comercial.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    architecture: 'Aplicación Full Stack con REST API, dashboard comercial y persistencia relacional.',
  },
  {
    name: 'Sistema Minimarket',
    description: 'Sistema de ventas, inventario, kardex, productos, combos y gestión de tiendas.',
    technologies: ['React', 'Laravel', 'MySQL'],
    architecture: 'Arquitectura web modular con panel operativo, control de stock y base transaccional.',
  },
  {
    name: 'Facturación Electrónica',
    description: 'Backend para integración con servicios de facturación electrónica.',
    technologies: ['Java', 'Spring Boot', 'APIs REST'],
    architecture: 'Servicios REST para integración externa, validación documental y procesos XML.',
  },
  {
    name: 'Reto Rimac AWS',
    description: 'Arquitectura serverless utilizando AWS Lambda, DynamoDB, SNS, SQS y API Gateway.',
    technologies: ['AWS', 'Serverless Framework', 'TypeScript'],
    architecture: 'Serverless orientado a eventos con colas, notificaciones, persistencia NoSQL y API pública.',
  },
  {
    name: 'API Veterinaria',
    description: 'Backend para gestión de clientes, mascotas y servicios veterinarios.',
    technologies: ['Node.js', 'REST API'],
    architecture: 'API REST con recursos de negocio, autenticación y persistencia relacional.',
  },
  {
    name: 'PokeAPI JWT',
    description: 'API con autenticación JWT y consumo de servicios externos.',
    technologies: ['Node.js', 'JavaScript', 'JWT'],
    architecture: 'Backend seguro con autenticación por token, integración externa y manejo de usuarios.',
  },
]

export const aiCapabilities = [
  {
    title: 'IA Generativa',
    icon: Sparkles,
    description:
      'Aplicación de modelos generativos para acelerar análisis, documentación, soporte técnico y experiencias inteligentes.',
  },
  {
    title: 'Automatización Inteligente',
    icon: Bot,
    description:
      'Diseño de flujos para reducir tareas manuales, integrar servicios y generar respuestas o documentos automáticamente.',
  },
  {
    title: 'Integración de APIs IA',
    icon: Network,
    description:
      'Consumo de APIs basadas en IA, OpenAI APIs y servicios inteligentes desde backends Node.js, Python o Java.',
  },
  {
    title: 'Desarrollo Asistido por IA',
    icon: BrainCircuit,
    description:
      'Uso de ChatGPT, GitHub Copilot, Prompt Engineering y FastAPI para prototipar y construir soluciones más rápido.',
  },
]

export const educationItems = [
  {
    title: 'Ingeniería de Sistemas',
    institution: 'Universidad Señor de Sipán',
    period: 'Enero 2017 - Diciembre 2021',
    icon: GraduationCap,
  },
  {
    title: 'Maestría en Dirección de TI',
    institution: 'Universidad Nacional de Trujillo',
    period: 'Agosto 2024 - En curso',
    icon: BriefcaseBusiness,
  },
  {
    title: 'Scrum.org PSM I',
    institution: 'Scrum.org',
    period: 'Agosto 2025 - Setiembre 2025',
    icon: ShieldCheck,
  },
]

export const contactLinks = [
  { label: 'LinkedIn', value: 'adrian-perales-', href: profile.linkedin, icon: Users },
  { label: 'GitHub', value: 'japch2019', href: profile.github, icon: Code2 },
  { label: 'Correo', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: MessageCircle },
  { label: 'Ubicación', value: profile.location, href: 'https://www.google.com/maps/place/Lima,+Peru', icon: MapPin },
]
