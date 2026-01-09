import { useAppTheme } from '@modules/theme';
import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import { IconButton } from 'react-native-paper';
import { Text } from 'react-native-paper';
import { Card } from 'react-native-paper';
import type { Props } from './types';

// Mock voice recorder - in production, use react-native-audio-recorder-player or similar
export default React.memo((props: Props) => {
  const { onRecordingComplete, maxDuration = 60, style } = props;
  const theme = useAppTheme();
  const [isRecording, setIsRecording] = React.useState(false);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const [recordedUri, setRecordedUri] = React.useState<string | null>(null);
  const intervalRef = React.useRef<NodeJS.Timeout>();

  const startRecording = () => {
    setIsRecording(true);
    setDuration(0);
    setRecordedUri(null);

    // Mock recording - in production, start actual recording
    intervalRef.current = setInterval(() => {
      setDuration((prev) => {
        if (prev >= maxDuration) {
          stopRecording();
          return maxDuration;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Mock: Generate a fake URI
    const mockUri = `file://mock_recording_${Date.now()}.m4a`;
    setRecordedUri(mockUri);
    onRecordingComplete(mockUri, duration);
  };

  const playRecording = () => {
    if (!recordedUri) return;
    setIsPlaying(true);
    // Mock playback - in production, use audio player
    setTimeout(() => {
      setIsPlaying(false);
    }, duration * 1000);
  };

  const stopPlayback = () => {
    setIsPlaying(false);
  };

  const deleteRecording = () => {
    setRecordedUri(null);
    setDuration(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card style={[styles.container, style]}>
      <Card.Content style={styles.content}>
        <View style={styles.controls}>
          {!recordedUri ? (
            <>
              {!isRecording ? (
                <IconButton
                  icon="microphone"
                  size={48}
                  iconColor={theme.colors.error}
                  onPress={startRecording}
                />
              ) : (
                <IconButton
                  icon="stop-circle"
                  size={48}
                  iconColor={theme.colors.error}
                  onPress={stopRecording}
                />
              )}
              <Text variant="bodyLarge" style={styles.duration}>
                {formatTime(duration)}
              </Text>
            </>
          ) : (
            <>
              {!isPlaying ? (
                <IconButton
                  icon="play-circle"
                  size={48}
                  iconColor={theme.colors.primary}
                  onPress={playRecording}
                />
              ) : (
                <IconButton
                  icon="stop-circle"
                  size={48}
                  iconColor={theme.colors.primary}
                  onPress={stopPlayback}
                />
              )}
              <Text variant="bodyMedium" style={styles.duration}>
                {formatTime(duration)}
              </Text>
              <IconButton
                icon="delete"
                size={32}
                iconColor={theme.colors.error}
                onPress={deleteRecording}
              />
            </>
          )}
        </View>
      </Card.Content>
    </Card>
  );
});

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
  },
  content: {
    padding: 16,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  duration: {
    minWidth: 60,
    textAlign: 'center',
    fontWeight: '600',
  },
});

