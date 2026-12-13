export type Persona = {
  id: string; name: string; nameNote: string; age: number;
  prefecture: string; municipality: string; municipalityCode: string;
  household: string; housing: string; situation: string; feeling: string;
  image: string; imageNote?: string; scenarioId: string; regionStatId?: string;
};

export type ScenarioEvent = {
  id: string; kicker: string; title: string;
  bridges?: Record<string, string>; // 前の場面の choice.id → つなぎ文
  body: string[]; question: string; choiceSetId: string;
};

export type Scenario = {
  id: string; personaId: string; title: string; events: ScenarioEvent[];
  insightOptions: string[];
  reflectPrompts: { id: string; text: string }[];
  talkPrompts: string[];
};

export type Outcome = {
  life: string; merits: string[]; cautions: string[];
  supports: string[]; professionals: string[]; resourceIds: string[];
};

export type Choice = { id: string; letter: string; label: string; sub: string; outcome: Outcome };
export type ChoiceSets = Record<string, Choice[]>;

export type Resource = {
  id: string; municipalityCode: string | null; prefecture: string | null; municipality: string | null;
  category: '相談窓口' | '制度・サービスを調べる';
  name: string; description: string; address?: string; phone?: string;
  url: string | null; urlNote: string; source: string; terms: string;
  checkedAt: string | null; // YYYY-MM-DD
  status: 'verified' | 'general' | 'sample';
};

export type Dataset = {
  id: string; name: string; status: 'implemented' | 'planned';
  value?: string; usedIn: string; source: string; terms: string; retrievedAt: string;
};

export type Survey = {
  id: string;
  questions: { id: string; text: string; low: string; high: string }[];
  freeText: { id: string; label: string }[];
};

export type SurveyResponse = {
  id: string; answeredAt: string; surveyId: string; scenarioId: string;
  choiceE1: string; choiceE2: string; visitedE1: string[]; visitedE2: string[];
  insights: string[];
  [questionOrFreeTextId: string]: string | number | string[];
};
