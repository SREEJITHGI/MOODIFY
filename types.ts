// FIX: Import React to make the JSX namespace available for type definitions.
import React from 'react';

export enum AppState {
    CAMERA = 'CAMERA',
    DETECTING = 'DETECTING',
    MOOD_CONFIRM = 'MOOD_CONFIRM',
    GENERATING = 'GENERATING',
    PLAYLIST = 'PLAYLIST',
}

export type Mood = 'Happy' | 'Sad' | 'Angry' | 'Surprised' | 'Neutral' | 'Fearful' | 'Disgusted';

export type Language = 'English' | 'Tamil' | 'Hindi' | 'Telugu' | 'Kannada' | 'Malayalam';

export enum PlaylistGoal {
    MAINTAIN = 'MAINTAIN',
    UPLIFT = 'UPLIFT',
}

export interface Song {
    title: string;
    artist: string;
    albumArtUrl: string;
}

export interface MoodOption {
    name: Mood;
    icon: (props: { className?: string }) => JSX.Element;
    color: string;
}
