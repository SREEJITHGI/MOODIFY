
import { Language, MoodOption } from './types';
import { HappyIcon, SadIcon, AngryIcon, SurprisedIcon, NeutralIcon, FearfulIcon, DisgustedIcon } from './components/icons';

export const LANGUAGES: Language[] = ['English', 'Tamil', 'Hindi', 'Telugu', 'Kannada', 'Malayalam'];

export const MOODS: MoodOption[] = [
    { name: 'Happy', icon: HappyIcon, color: 'text-yellow-400' },
    { name: 'Sad', icon: SadIcon, color: 'text-blue-400' },
    { name: 'Angry', icon: AngryIcon, color: 'text-red-500' },
    { name: 'Surprised', icon: SurprisedIcon, color: 'text-purple-400' },
    { name: 'Neutral', icon: NeutralIcon, color: 'text-gray-400' },
    { name: 'Fearful', icon: FearfulIcon, color: 'text-green-400' },
    { name: 'Disgusted', icon: DisgustedIcon, color: 'text-orange-500' },
];
