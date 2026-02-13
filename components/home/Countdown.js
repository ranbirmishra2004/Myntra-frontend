import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, AppState } from 'react-native';

const Countdown = ({ until, size, onFinish, digitStyle, digitTxtStyle, timeToShow, timeLabels, timeLabelStyle }) => {
  const [remainingSecs, setRemainingSecs] = useState(until);
  const appState = useRef(AppState.currentState);
  const backgroundTime = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    startTimer();

    return () => {
      subscription.remove();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (remainingSecs === 0) {
      if (onFinish) {
        onFinish();
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
  }, [remainingSecs, onFinish]);

  const handleAppStateChange = (nextAppState) => {
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      if (backgroundTime.current) {
        const elapsed = (Date.now() - backgroundTime.current) / 1000;
        setRemainingSecs(prev => Math.max(0, prev - Math.round(elapsed)));
      }
      startTimer();
    } else if (nextAppState === 'background') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      backgroundTime.current = Date.now();
    }
    appState.current = nextAppState;
  };

  const startTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setRemainingSecs(prev => Math.max(0, prev - 1));
    }, 1000);
  };

  const getTimeLeft = () => {
    const hours = Math.floor(remainingSecs / 3600);
    const minutes = Math.floor((remainingSecs % 3600) / 60);
    const seconds = Math.floor(remainingSecs % 60);
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = getTimeLeft();

  const renderDigit = (digit, label) => (
    <View style={styles.timeContainer}>
      <View style={[styles.digitContainer, digitStyle]}>
        <Text style={[styles.digitText, { fontSize: size }, digitTxtStyle]}>{String(digit).padStart(2, '0')}</Text>
      </View>
      {label && <Text style={[styles.label, timeLabelStyle]}>{label}</Text>}
    </View>
  );

  return (
    <View style={styles.container}>
      {timeToShow.includes('H') && renderDigit(hours, timeLabels.h)}
      {timeToShow.includes('M') && renderDigit(minutes, timeLabels.m)}
      {timeToShow.includes('S') && renderDigit(seconds, timeLabels.s)}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  timeContainer: {
    alignItems: 'center',
    marginHorizontal: 5,
  },
  digitContainer: {
    padding: 5,
    borderRadius: 5,
  },
  digitText: {
    fontWeight: 'bold',
  },
  label: {
    marginTop: 5,
  },
});

export default Countdown;
