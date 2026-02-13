import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import StudioHeader from '../components/studio/StudioHeader';
import StoryCarousel from '../components/studio/StoryCarousel';
import StudioPostCard from '../components/studio/StudioPostCard';
import TrendingLooks from '../components/studio/TrendingLooks';
import { posts, stories, trendingLooks } from '../mockData';
import { useTheme } from '../src/hooks/useTheme';

import ImageAssets from '../utils/imageAssets';

const StudioLogo = ImageAssets.appLogos.studio;

const StudioScreen = ({ navigation }) => {
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [feed, setFeed] = useState([]);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setFeed(posts);
      setLoading(false);
    }, 2000);
  }, []);

  const renderItem = ({ item }) => {
    if (item.type === 'post') {
      return <StudioPostCard post={item.data} navigation={navigation} />;
    }
    if (item.type === 'trending') {
      return <TrendingLooks looks={item.data} navigation={navigation} />;
    }
    return null;
  };

  const listHeader = () => (
    <>
      <StoryCarousel stories={stories} navigation={navigation} />
      <View style={[styles.divider, { backgroundColor: theme.secondary }]} />
    </>
  );

  const data = [
    { type: 'post', data: posts[0] },
    { type: 'trending', data: trendingLooks },
    { type: 'post', data: posts[1] },
  ];

  if (loading) {
    return (
      <View style={[styles.loaderContainer, { backgroundColor: theme.primary }]}>
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <StudioHeader logoSource={StudioLogo} navigation={navigation} />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        ListHeaderComponent={listHeader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 8,
  },
});

export default StudioScreen;
