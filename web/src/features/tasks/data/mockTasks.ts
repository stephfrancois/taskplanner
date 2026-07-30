import type { Task } from "../types/task";

export const INITIAL_MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Préparer la maquette du Dashboard',
    description: 'Designer les cartes de tâches et le composant d\'ajout rapide pour mobile.',
    dueDate: '2026-08-05',
    priority: 'high',
    completed: false,
    createdAt: new Date().toISOString(),
    subtasks: [
      { id: '101', title: 'Créer les composants UI de base', completed: true },
      { id: '102', title: 'Ajouter les icônes Lucide-React', completed: false },
    ],
  },
  {
    id: '2',
    title: 'Acheter du matériel de bureau',
    description: 'Support d\'ordinateur portable et câble HDMI.',
    dueDate: '2026-08-01',
    priority: 'medium',
    completed: false,
    createdAt: new Date().toISOString(),
    subtasks: [],
  },
  {
    id: '3',
    title: 'Réviser la configuration Tailwind v3',
    description: 'Vérifier l\'intégration avec PostCSS et Vite.',
    dueDate: '2026-07-30',
    priority: 'low',
    completed: true,
    createdAt: new Date().toISOString(),
    subtasks: [
      { id: '301', title: 'Valider le fichier postcss.config.js', completed: true },
    ],
  },
];