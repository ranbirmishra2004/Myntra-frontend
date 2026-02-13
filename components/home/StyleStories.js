import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Pressable, Modal } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../src/hooks/useTheme';
import { coerceBool } from '../../utils/coerceBool';
import SectionHeader from './SectionHeader';

import ImageAssets from '../../utils/imageAssets';

const stories = [
  { id: '1', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog1) },
  { id: '2', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog2) },
  { id: '3', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog3) },
  { id: '4', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog4) },
  { id: '5', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog1_png) },
  { id: '6', image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog2_png) },
];

const StoryThumbnail = ({ story, onPress }) => {
  const { theme } = useTheme();
  return (
  <Pressable style={styles.thumbnailContainer} onPress={onPress}>
    <LinearGradient
      colors={[theme.accent, '#ff9a8b']}
      style={styles.gradientBorder}
    >
      <Image source={story.image} style={[styles.thumbnailImage, { borderColor: theme.primary }]} />
    </LinearGradient>
  </Pressable>
)};

const StyleStories = ({ navigation }) => {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const handleViewAll = () => {
    navigation?.navigate('ViewAllProductsScreen', { title: 'Style Stories' });
  };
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
      <SectionHeader title="Style Stories" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
        {stories.map((story) => (
          <StoryThumbnail key={story.id} story={story} onPress={() => openStory(story)} />
        ))}
      </ScrollView>
      {selectedStory && (
        <Modal visible={coerceBool(modalVisible)} transparent={true} onRequestClose={closeStory}>
          <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.9)' }]}>
            <Image source={selectedStory.image} style={styles.storyImage} />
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
    paddingVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 15,
  },
  storiesContainer: {
    paddingLeft: 20,
    paddingTop: 10,
  },
  thumbnailContainer: {
    marginRight: 15,
  },
  gradientBorder: {
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnailImage: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyImage: {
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

export default StyleStories;