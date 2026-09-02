export interface Topic {
  id: string
  slug: string
  title: string
  description: string
  order: number
}

export interface Module {
  id: string
  title: string
  slug: string
  description: string
  icon: string
  topics: Topic[]
}

export interface QuizQuestion {
  question: string
  options: string[]
  correctAnswer: number
  explanation?: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface ProgressState {
  [lessonSlug: string]: boolean
}