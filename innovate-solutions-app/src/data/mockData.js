const users = [
  {
    id: '1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    fullName: 'Administrador Principal',
    email: 'admin@innovate.com',
  },
  {
    id: '2',
    username: 'empleado1',
    password: 'emp123',
    role: 'employee',
    fullName: 'Carlos Andres',
    email: 'carlos.andres@innovate.com',
  },
  {
    id: '3',
    username: 'empleado2',
    password: 'emp123',
    role: 'employee',
    fullName: 'Aylen Quintana',
    email: 'aylen.quintana@innovate.com',
  },
];

const projects = [
  {
    id: 'P1',
    name: 'Desarrollo Web Cliente A',
    description: 'Creación de un sitio web corporativo moderno y responsivo.',
    status: 'En Progreso',
    assignedTo: 'empleado1',
    clientId: 'C1',
  },
  {
    id: 'P2',
    name: 'App Móvil Cliente B',
    description: 'Diseño y desarrollo de aplicación móvil para iOS y Android.',
    status: 'Pendiente',
    assignedTo: 'empleado2',
    clientId: 'C2',
  },
  {
    id: 'P3',
    name: 'Consultoría SEO Cliente A',
    description: 'Optimización para motores de búsqueda y estrategia de contenido.',
    status: 'Completado',
    assignedTo: 'empleado1',
    clientId: 'C1',
  },
];

const clients = [
  {
    id: 'C1',
    name: 'Empresa Alfa S.A.',
    contactPerson: 'Julio Garcia',
    contactEmail: 'julio.garcia@alfa.com',
  },
  {
    id: 'C2',
    name: 'Negocio Beta SRL',
    contactPerson: 'Antonio Montana',
    contactEmail: 'tony.montana@beta.com',
  },
];

export { users, projects, clients };
