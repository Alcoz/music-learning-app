import React, { useState, useEffect } from 'react';
import { Text, View, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

import { useAudioPlayer } from 'expo-audio'

import { ExportPianoNotes } from '../../components/export-piano-notes';

function getRandomSound(sounds: Record<string, any>) {

    const soundKeys = Object.keys(sounds);
    const randomKey = soundKeys[Math.floor(Math.random() * soundKeys.length)];
    return [randomKey, sounds[randomKey as keyof typeof sounds]];
}

function generateRandomSoundList(count: number, sounds: Record<string, any>) {
    const guessSounds = [];
    for (let i = 0; i < count; i++) {
        guessSounds.push(getRandomSound(sounds));
    }
    return guessSounds;
}

export default function HearingGamePage() {

    const [soundsNumber, setSoundsNumber] = useState(5);
    const [timeActivated, setTimeActivated] = useState(true);
    const [findingSeconds, setFindingSeconds] = useState(10);

    const [level, setLevel] = useState('easy');
    const [sounds, setSounds] = useState(ExportPianoNotes(level) || {});

    const randomSounds = generateRandomSoundList(soundsNumber, sounds);

    const [currentSoundIndex, setCurrentSoundIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [intervalId, setIntervalId] = useState<number | null>(null);

    const [revealAnswer, setRevealAnswer] = useState(false);

    const player = useAudioPlayer();

    const secondsData = Array.from({ length: 26 }, (_, i) => ({
        label: `${i + 5}`,
        value: i + 5
    }));

    const soundsData = Array.from({ length: 20 }, (_, i) => ({
        label: `${i + 1}`,
        value: i + 1
    }));

    useEffect(() => {
        if (currentSoundIndex >= randomSounds.length + 1 && isPlaying) {
            setIsPlaying(false);
        }
    }, [currentSoundIndex, randomSounds.length, isPlaying]);

    const startGame = () => {
        setIsPlaying(true);
        setCurrentSoundIndex(0);

        if (timeActivated) {
            const interval = setInterval(() => {
                setCurrentSoundIndex((prevIndex) => {
                    if (prevIndex + 1 >= soundsNumber) {
                        clearInterval(interval);
                        setIsPlaying(false);
                        return prevIndex;
                    }
                    return prevIndex + 1;
                });
            }, findingSeconds * 1000);
            setIntervalId(interval as unknown as number);
        }
    }

    const stopGame = () => {
        if (intervalId) {
            clearInterval(intervalId);
            setIntervalId(null);
        }
        setIsPlaying(false);
    }

    const resetGame = () => {
        stopGame();
        setCurrentSoundIndex(0);
    }

    const nextSound = () => {
        if (intervalId) {
            clearInterval(intervalId);
            setIntervalId(null);
        }

        const newIndex = currentSoundIndex + 1;
        setCurrentSoundIndex(newIndex)

        if (newIndex < randomSounds.length) {
            if (timeActivated) {
                const interval = setInterval(() => {
                    setCurrentSoundIndex((prevIndex) => {
                        if (prevIndex + 1 >= soundsNumber) {
                            clearInterval(interval);
                            setIsPlaying(false);
                            return prevIndex;
                        }
                        return prevIndex + 1;
                    });
                }, findingSeconds * 1000);
                setIntervalId(interval as unknown as number);
            }
        }

        setRevealAnswer(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Hearing Game</Text>
            </View>

            {!isPlaying && (
                <View style={styles.formContainer}>
                    <View style={styles.numberInputsRow}>
                        <View style={styles.halfInputGroup}>
                            <Text style={styles.label}>⏱️ Secondes par note</Text>
                            <Dropdown
                                style={styles.smallDropdown}
                                selectedTextStyle={styles.selectedTextStyle}
                                itemTextStyle={styles.itemTextStyle}
                                data={secondsData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder=""
                                value={findingSeconds}
                                onChange={item => setFindingSeconds(item.value)}
                                search={false}
                                autoScroll={false}
                                flatListProps={{
                                    initialScrollIndex: Math.max(0, secondsData.findIndex(item => item.value === findingSeconds) - 2),
                                    getItemLayout: (_, index) => ({
                                        length: 50,
                                        offset: 50 * index,
                                        index,
                                    }),
                                }}
                            />
                        </View>

                        <View style={styles.halfInputGroup}>
                            <Text style={styles.label}>🎼 Nombre de notes</Text>
                            <Dropdown
                                style={styles.smallDropdown}
                                selectedTextStyle={styles.selectedTextStyle}
                                itemTextStyle={styles.itemTextStyle}
                                data={soundsData}
                                maxHeight={300}
                                labelField="label"
                                valueField="value"
                                placeholder=""
                                value={soundsNumber}
                                onChange={item => setSoundsNumber(item.value)}
                                search={false}
                                autoScroll={false}
                                flatListProps={{
                                    initialScrollIndex: Math.max(0, soundsData.findIndex(item => item.value === soundsNumber) - 2),
                                    getItemLayout: (_, index) => ({
                                        length: 50,
                                        offset: 50 * index,
                                        index,
                                    }),
                                }}
                            />
                        </View>

                    </View>
                    <View>
                        <Text style={styles.label}>🎚️ Niveau</Text>
                        <Dropdown
                            style={styles.dropdown}
                            selectedTextStyle={styles.selectedTextStyle}
                            itemTextStyle={styles.itemTextStyle}
                            data={[
                                { label: 'Facile', value: 'easy' },
                                { label: 'Moyen', value: 'medium' },
                            ]}
                            maxHeight={200}
                            labelField="label"
                            valueField="value"
                            placeholder=""
                            value={level}
                            onChange={item => {
                                setLevel(item.value);
                                const newSounds = ExportPianoNotes(item.value);
                                setSounds(newSounds || {});
                            }}
                            search={false}
                            autoScroll={false}
                            flatListProps={{
                                initialScrollIndex: Math.max(0, ['easy', 'medium'].findIndex(item => item === level) - 2),
                                getItemLayout: (_, index) => ({
                                    length: 50,
                                    offset: 50 * index,
                                    index,
                                }),
                            }}
                        />
                    </View>
                    <View style={styles.switchGroup}>
                        <View style={styles.switchContainer}>
                            <Text style={styles.switchLabel}> Temps activées</Text>
                            <Switch
                                value={timeActivated}
                                onValueChange={setTimeActivated}
                                trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: '#4CAF50' }}
                                thumbColor={timeActivated ? '#ffffff' : '#f4f3f4'}
                            />
                        </View>
                    </View>
                </View>
            )}


            <View style={styles.chordContainer}>
                {isPlaying ? (
                    <View>
                        <TouchableOpacity style={[styles.button, styles.startButton]} onPress={() => {
                            player.replace(randomSounds[currentSoundIndex][1])
                            player.play()
                            player.seekTo(0)
                        }}>
                            <Text style={styles.buttonText}>▶️ Son</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={[styles.button]} onPress={() => setRevealAnswer(true)}>
                            <Text style={styles.buttonText}>🔍 Révéler la réponse</Text>
                        </TouchableOpacity>

                        {revealAnswer && currentSoundIndex < randomSounds.length && (
                            <Text
                                style={styles.chordDisplay}
                                selectable={false}
                                allowFontScaling={false}
                            >
                                {randomSounds[currentSoundIndex][0]}
                            </Text>
                        )}
                    </View>
                ) : (
                    <Text
                        style={styles.readyText}
                        selectable={false}
                        allowFontScaling={false}
                    >
                        Vous êtes prêt ?
                    </Text>
                )}
            </View>

            {isPlaying && currentSoundIndex < randomSounds.length && (
                <View style={styles.progressContainer}>
                    <Text style={styles.progress}>
                        {currentSoundIndex + 1} / {randomSounds.length}
                    </Text>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${((currentSoundIndex + 1) / randomSounds.length) * 100}%` }
                            ]}
                        />
                    </View>
                </View>
            )}

            <View style={styles.buttonContainer}>
                {!isPlaying ? (
                    <TouchableOpacity style={[styles.button, styles.startButton]} onPress={startGame}>
                        <Text style={styles.buttonText}>▶️ Start</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={nextSound}>
                        <Text style={styles.buttonText}>⏭️ Suivant</Text>
                    </TouchableOpacity>

                )}

                {isPlaying && (
                    <TouchableOpacity style={[styles.button, styles.stopButton]} onPress={stopGame}>
                        <Text style={styles.buttonText}>⏹️ Stop</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={resetGame}>
                    <Text style={styles.buttonText}>🔄 Reset</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#3c3e92ff',
    },
    header: {
        marginBottom: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ffffff',
    },
    chordContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        borderRadius: 35,
        padding: 30,
        marginBottom: 30,
        minWidth: 250,
        alignItems: 'center',
    },
    chordDisplay: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#ffffff',
        textAlign: 'center',
    },
    readyText: {
        fontSize: 24,
        fontWeight: '600',
        color: '#ffffff',
        textAlign: 'center',
        backgroundColor: 'transparent',
    },
    progressContainer: {
        alignItems: 'center',
        marginBottom: 40,
        width: '80%',
    },
    progress: {
        fontSize: 18,
        color: '#ffffff',
        marginBottom: 10,
        fontWeight: '600',
    },
    progressBar: {
        width: '100%',
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#4CAF50',
        borderRadius: 4,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 40,
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    button: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 5,
    },
    startButton: {
        backgroundColor: '#4CAF50',
    },
    stopButton: {
        backgroundColor: '#F44336',
    },
    nextButton: {
        backgroundColor: '#2196F3',
    },
    resetButton: {
        backgroundColor: '#FF9800',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    backButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    backButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    formContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        borderRadius: 35,
        padding: 25,
        width: '100%',
        maxWidth: 350,
        marginBottom: 20,
    },
    inputGroup: {
        marginBottom: 25,
    },
    numberInputsRow: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 25,
    },
    halfInputGroup: {
        flex: 1,
    },
    smallDropdown: {
        height: 50,
        backgroundColor: 'rgba(76, 47, 47, 0.2)',
        borderRadius: 15,
        paddingHorizontal: 10,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    label: {
        fontSize: 18,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 10,
    },
    dropdown: {
        height: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 15,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    selectedTextStyle: {
        fontSize: 18,
        color: '#ffffff',
        fontWeight: '600',
        textAlign: 'center',
    },
    itemTextStyle: {
        fontSize: 16,
        color: '#000000',
        textAlign: 'center',
        fontWeight: '500',
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(76, 47, 47, 0.2)',
        borderRadius: 15,
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        width: '100%',
    },
    switchLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
    switchGroup: {
        marginTop: 10,
        marginBottom: 5,
    },
});