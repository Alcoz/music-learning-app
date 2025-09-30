const audioFolder = '../assets/sounds/piano_notes';

export function ExportPianoNotes(level: string) {
    if (level === 'easy') {
        return {
            'Do5': require(`${audioFolder}/octave_5/Do5.wav`),
            'Do#-Reb-5': require(`${audioFolder}/octave_5/Do#-Reb-5.wav`),
            'Re5': require(`${audioFolder}/octave_5/Re5.wav`),
            'Re#-Mib-5': require(`${audioFolder}/octave_5/Re#-Mib-5.wav`),
            'Mi5': require(`${audioFolder}/octave_5/Mi5.wav`),
            'Fa5': require(`${audioFolder}/octave_5/Fa5.wav`),
            'Fa#-Solb-5': require(`${audioFolder}/octave_5/Fa#-Solb-5.wav`),
            'Sol5': require(`${audioFolder}/octave_5/Sol5.wav`),
            'Sol#-Lab-5': require(`${audioFolder}/octave_5/Sol#-Lab-5.wav`),
            'La5': require(`${audioFolder}/octave_5/La5.wav`),
            'La#-Sib-5': require(`${audioFolder}/octave_5/La#-Sib-5.wav`),
            'Si5': require(`${audioFolder}/octave_5/Si5.wav`),
        }
    }
    else if (level === 'medium') {
        return {
            'Do4': require(`${audioFolder}/octave_4/Do4.wav`),
            'Do#-Reb-4': require(`${audioFolder}/octave_4/Do#-Reb-4.wav`),
            'Re4': require(`${audioFolder}/octave_4/Re4.wav`),
            'Re#-Mib-4': require(`${audioFolder}/octave_4/Re#-Mib-4.wav`),
            'Mi4': require(`${audioFolder}/octave_4/Mi4.wav`),
            'Fa4': require(`${audioFolder}/octave_4/Fa4.wav`),
            'Fa#-Solb-4': require(`${audioFolder}/octave_4/Fa#-Solb-4.wav`),
            'Sol4': require(`${audioFolder}/octave_4/Sol4.wav`),
            'Sol#-Lab-4': require(`${audioFolder}/octave_4/Sol#-Lab-4.wav`),
            'La4': require(`${audioFolder}/octave_4/La4.wav`),
            'La#-Sib-4': require(`${audioFolder}/octave_4/La#-Sib-4.wav`),
            'Si4': require(`${audioFolder}/octave_4/Si4.wav`),

            'Do5': require(`${audioFolder}/octave_5/Do5.wav`),
            'Do#-Reb-5': require(`${audioFolder}/octave_5/Do#-Reb-5.wav`),
            'Re5': require(`${audioFolder}/octave_5/Re5.wav`),
            'Re#-Mib-5': require(`${audioFolder}/octave_5/Re#-Mib-5.wav`),
            'Mi5': require(`${audioFolder}/octave_5/Mi5.wav`),
            'Fa5': require(`${audioFolder}/octave_5/Fa5.wav`),
            'Fa#-Solb-5': require(`${audioFolder}/octave_5/Fa#-Solb-5.wav`),
            'Sol5': require(`${audioFolder}/octave_5/Sol5.wav`),
            'Sol#-Lab-5': require(`${audioFolder}/octave_5/Sol#-Lab-5.wav`),
            'La5': require(`${audioFolder}/octave_5/La5.wav`),
            'La#-Sib-5': require(`${audioFolder}/octave_5/La#-Sib-5.wav`),
            'Si5': require(`${audioFolder}/octave_5/Si5.wav`),

            'Do6': require(`${audioFolder}/octave_6/Do6.wav`),
            'Do#-Reb-6': require(`${audioFolder}/octave_6/Do#-Reb-6.wav`),
            'Re6': require(`${audioFolder}/octave_6/Re6.wav`),
            'Re#-Mib-6': require(`${audioFolder}/octave_6/Re#-Mib-6.wav`),
            'Mi6': require(`${audioFolder}/octave_6/Mi6.wav`),
            'Fa6': require(`${audioFolder}/octave_6/Fa6.wav`),
            'Fa#-Solb-6': require(`${audioFolder}/octave_6/Fa#-Solb-6.wav`),
            'Sol6': require(`${audioFolder}/octave_6/Sol6.wav`),
            'Sol#-Lab-6': require(`${audioFolder}/octave_6/Sol#-Lab-6.wav`),
            'La6': require(`${audioFolder}/octave_6/La6.wav`),
            'La#-Sib-6': require(`${audioFolder}/octave_6/La#-Sib-6.wav`),
            'Si6': require(`${audioFolder}/octave_6/Si6.wav`),
        }
    } else {
        return null;
    }
}