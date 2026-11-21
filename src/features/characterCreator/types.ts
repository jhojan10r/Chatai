import type { Character, CharacterCategory, CharacterDraft, CharacterExampleDialogue } from '@/types';

export type CreatorStepId = 'basic' | 'personality' | 'story' | 'conversation';

export interface CreatorStep {
  id: CreatorStepId;
  label: string;
}

export const CREATOR_STEPS: CreatorStep[] = [
  { id: 'basic', label: 'Información básica' },
  { id: 'personality', label: 'Personalidad' },
  { id: 'story', label: 'Historia' },
  { id: 'conversation', label: 'Conversación' },
];

/**
 * Estado del formulario del creador: extiende CharacterDraft con los campos
 * adicionales del modelo y con todos los textos garantizados como cadenas
 * (los opcionales del borrador se rellenan con cadenas vacías).
 */
export interface CharacterFormState extends Omit<CharacterDraft, 'communicationStyle' | 'toneOfVoice' | 'worldDescription' | 'occupation' | 'imageUrl' | 'tags' | 'traits' | 'interests' | 'likes' | 'dislikes'> {
  communicationStyle: string;
  toneOfVoice: string;
  worldDescription: string;
  occupation: string;
  imageUrl: string;
  tags: string[];
  traits: string[];
  interests: string[];
  likes: string[];
  dislikes: string[];
  bannerUrl: string;
  temperament: string;
  background: string;
  relationships: string[];
  responseStyle: string;
  characterInstructions: string;
  conversationGuidelines: string;
  exampleDialogues: CharacterExampleDialogue[];
}

export function createEmptyForm(): CharacterFormState {
  return {
    name: '',
    description: '',
    category: '' as CharacterCategory,
    personality: '',
    backstory: '',
    greeting: '',
    imageUrl: '',
    bannerUrl: '',
    creatorId: 'local-user',
    tags: [],
    traits: [],
    communicationStyle: '',
    toneOfVoice: '',
    interests: [],
    likes: [],
    dislikes: [],
    temperament: '',
    background: '',
    worldDescription: '',
    occupation: '',
    relationships: [],
    responseStyle: '',
    characterInstructions: '',
    conversationGuidelines: '',
    exampleDialogues: [],
  };
}

/** Convierte el estado del formulario en un CharacterDraft listo para el CRUD. */
export function formToDraft(form: CharacterFormState): CharacterDraft {
  return {
    name: form.name.trim(),
    description: form.description.trim(),
    category: form.category,
    personality: form.personality.trim(),
    backstory: form.backstory.trim(),
    greeting: form.greeting.trim(),
    creatorId: form.creatorId,
    imageUrl: form.imageUrl.trim() || undefined,
    tags: form.tags,
    traits: form.traits,
    communicationStyle: form.communicationStyle.trim(),
    toneOfVoice: form.toneOfVoice.trim(),
    interests: form.interests,
    likes: form.likes,
    dislikes: form.dislikes,
    worldDescription: form.worldDescription.trim(),
    occupation: form.occupation.trim(),
  };
}

/** Carga un personaje existente en el formulario para editarlo. */
export function characterToForm(character: Character): CharacterFormState {
  return {
    ...createEmptyForm(),
    name: character.name,
    description: character.description,
    category: character.category,
    personality: character.personality,
    backstory: character.backstory,
    greeting: character.greeting,
    imageUrl: character.imageUrl,
    bannerUrl: character.bannerUrl ?? '',
    tags: [...character.tags],
    traits: [...character.traits],
    communicationStyle: character.communicationStyle,
    toneOfVoice: character.toneOfVoice,
    interests: [...character.interests],
    likes: [...character.likes],
    dislikes: [...character.dislikes],
    temperament: character.temperament,
    background: character.background,
    worldDescription: character.worldDescription,
    occupation: character.occupation,
    relationships: [...character.relationships],
    responseStyle: character.responseStyle,
    characterInstructions: character.characterInstructions,
    conversationGuidelines: character.conversationGuidelines,
    exampleDialogues: character.exampleDialogues.map((d) => ({ ...d })),
  };
}
