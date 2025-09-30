import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

function generateRandomChords(chordsList: string[], minmaj: string[], chordsNumber: number) {
    const chords = [];
    for (let i = 0; i < chordsNumber; i++) {
        const randomChordsNumber = Math.floor(Math.random() * chordsList.length);
        const randomMinMajNumber = Math.floor(Math.random() * 2);
        chords.push(chordsList[randomChordsNumber] + minmaj[randomMinMajNumber]);
    }

    return chords;
}

export default function AccordsGameScreen() {

    const [chordsNumber, setChordsNumber] = useState(10);
    const [alterations, setAlterations] = useState(false);
    const [timeActivated, setTimeActivated] = useState(true);
    const [findingSeconds, setFindingSeconds] = useState(10);

    const chordswithoutalteration = ['Do', 'Ré', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
    const chordswithalteration = ['Do', 'Do#', 'Ré', 'Ré#', 'Réb', 'Mi', 'Mib', 'Fa', 'Fa#', 'Sol', 'Sol#', 'Solb', 'La', 'La#', 'Lab', 'Si', 'Sib'];
    const minmaj = ["min", "maj"];

    const [currentChordIndex, setCurrentChordIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [intervalId, setIntervalId] = useState<number | null>(null);

    const randomChordsList = generateRandomChords(
        alterations ? chordswithalteration : chordswithoutalteration,
        minmaj,
        Number(chordsNumber)
    );

    const secondsData = Array.from({ length: 26 }, (_, i) => ({
        label: `${i + 5}`,
        value: i + 5
    }));

    const chordsData = Array.from({ length: 20 }, (_, i) => ({
        label: `${i + 1}`,
        value: i + 1
    }));


    useEffect(() => {
        if (currentChordIndex >= randomChordsList.length + 1 && isPlaying) {
            setIsPlaying(false);
        }
    }, [currentChordIndex, randomChordsList.length, isPlaying]);


    const startGame = () => {
        setIsPlaying(true);
        setCurrentChordIndex(0);

        if (timeActivated) {
            const interval = setInterval(() => {
                setCurrentChordIndex(prev => {
                    if (prev >= randomChordsList.length - 1) {
                        clearInterval(interval);
                        setIsPlaying(false);
                        return prev;
                    }
                    return prev + 1;
                });
            }, Number(findingSeconds) * 1000);
            setIntervalId(interval);
        }
    };

    const stopGame = () => {
        if (intervalId) {
            clearInterval(intervalId);
            setIntervalId(null);
        }
        setIsPlaying(false);
    };

    const resetGame = () => {
        stopGame();
        setCurrentChordIndex(0);
    };

    const nextChord = () => {
        if (intervalId) {
            clearInterval(intervalId);
        }

        const newIndex = currentChordIndex + 1;
        setCurrentChordIndex(newIndex);

        if (newIndex < randomChordsList.length) {
            if (timeActivated) {
                const interval = setInterval(() => {
                    setCurrentChordIndex(prev => {
                        if (prev >= randomChordsList.length - 1) {
                            clearInterval(interval);
                            setIsPlaying(false);
                            return prev;
                        }
                        return prev + 1;
                    });
                }, Number(findingSeconds) * 1000);

                setIntervalId(interval);
            }
        }
    };

    return (
            <View style={styles.container}>

                {!isPlaying &&
                    (<View style={styles.header}>
                        <Text style={styles.title}>🎵 Play the chords</Text>
                    </View>)}

                {!isPlaying && (
                    <View style={styles.formContainer}>
                        <View style={styles.numberInputsRow}>
                            <View style={styles.halfInputGroup}>
                                <Text style={styles.label}>⏱️ Secondes par accord</Text>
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
                                <Text style={styles.label}>🎼 Nombre d'accords</Text>
                                <Dropdown
                                    style={styles.smallDropdown}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    itemTextStyle={styles.itemTextStyle}
                                    data={chordsData}
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder=""
                                    value={chordsNumber}
                                    onChange={item => setChordsNumber(item.value)}
                                    search={false}
                                    autoScroll={false}
                                    flatListProps={{
                                        initialScrollIndex: Math.max(0, chordsData.findIndex(item => item.value === chordsNumber) - 2),
                                        getItemLayout: (_, index) => ({
                                            length: 50,
                                            offset: 50 * index,
                                            index,
                                        }),
                                    }}
                                />
                            </View>
                        </View>

                        <View style={styles.switchGroup}>
                            <View style={styles.switchContainer}>
                                <Text style={styles.switchLabel}>♯♭ Altérations activées</Text>
                                <Switch
                                    value={alterations}
                                    onValueChange={setAlterations}
                                    trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: '#4CAF50' }}
                                    thumbColor={alterations ? '#ffffff' : '#f4f3f4'}
                                />
                            </View>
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
                        <Text
                            style={styles.chordDisplay}
                            selectable={false}
                            allowFontScaling={false}
                        >
                            {currentChordIndex < randomChordsList.length
                                ? randomChordsList[currentChordIndex]
                                : "🎉 Terminé!"
                            }
                        </Text>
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

                {isPlaying && currentChordIndex < randomChordsList.length && (
                    <View style={styles.progressContainer}>
                        <Text style={styles.progress}>
                            {currentChordIndex + 1} / {randomChordsList.length}
                        </Text>
                        <View style={styles.progressBar}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${((currentChordIndex + 1) / randomChordsList.length) * 100}%` }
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
                        <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={nextChord}>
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
        );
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
            marginBottom: 5,
        },
});