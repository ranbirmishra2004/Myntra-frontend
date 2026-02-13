import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Modal } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../src/hooks/useTheme';
import { coerceBool } from '../../utils/coerceBool';
import { creators } from '../../mockData';

const StoryCarousel = ({ stories }) => {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);

  const openStory = (story) => {
    setSelectedStory(story);
    setModalVisible(true);
  };

  const closeStory = () => {
    setModalVisible(false);
    setSelectedStory(null);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {stories.map((story, index) => (
          <Pressable key={index} style={styles.storyContainer} onPress={() => openStory(story)}>
            <LinearGradient
              colors={[theme.accent, '#ff9a8b']}
              style={styles.gradientBorder}
            >
              <Image source={creators[story.creatorId].avatar} style={[styles.storyImage, { borderColor: theme.primary }]} />
            </LinearGradient>
            <Text style={[styles.creatorName, { color: theme.text }]}>{creators[story.creatorId].name}</Text>
          </Pressable>
        ))}
      </ScrollView>
      {selectedStory && (
        <Modal visible={coerceBool(modalVisible)} transparent={true} onRequestClose={closeStory}>
          <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.9)' }]}>
            <Image source={selectedStory.image} style={styles.fullStoryImage} />
            <Pressable style={styles.closeButton} onPress={closeStory}>
              <Feather name="x" size={32} color="#fff" />
            </Pressable>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    paddingLeft: 20,
  },
  storyContainer: {
    alignItems: 'center',
    marginRight: 15,
  },
  gradientBorder: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
  },
  creatorName: {
    marginTop: 8,
    fontSize: 12,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullStoryImage: {
    width: '100%',
    height: '90%',
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
  },
});

export default StoryCarousel;