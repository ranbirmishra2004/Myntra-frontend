import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable } from 'react-native';
import SectionHeader from './SectionHeader';
import { useTheme } from '../../src/hooks/useTheme';
import ImageAssets from '../../utils/imageAssets';

const blogPosts = [
  {
    id: '1',
    title: '5 Must-Have Fashion Trends This Season',
    image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog1),
    author: 'Myntra Fashion',
    date: 'Oct 26, 2023',
  },
  {
    id: '2',
    title: 'Your Guide to Winter Wardrobe Essentials',
    image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog2),
    author: 'Style Guru',
    date: 'Nov 10, 2023',
  },
  {
    id: '3',
    title: 'Accessorize Like a Pro: Tips and Tricks',
    image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog3),
    author: 'Fashionista',
    date: 'Dec 01, 2023',
  },
  {
    id: '4',
    title: 'Sustainable Fashion: Making Eco-Friendly Choices',
    image: (ImageAssets.BlogImages && ImageAssets.BlogImages.blog4),
    author: 'Green Living',
    date: 'Dec 15, 2023',
  },
];

const BlogPosts = ({ navigation }) => {
  const theme = useTheme();

  const handleViewAll = () => {
    // Navigate to a dedicated blog screen or general product screen
    navigation.navigate('ViewAllProductsScreen', { title: 'From Our Blog' });
  };

  const renderItem = ({ item }) => (
    <Pressable style={[styles.postCard, { backgroundColor: theme.secondary }]} onPress={() => navigation.navigate('ViewAllProductsScreen', { title: item.title, searchTerm: item.title })}>
      <Image source={item.image} style={styles.postImage} />
      <View style={styles.postInfo}>
        <Text style={[styles.postTitle, { color: theme.text }]}>{item.title}</Text>
        <Text style={[styles.postMeta, { color: theme.textMuted }]}>{item.author} • {item.date}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <SectionHeader title="From Our Blog" onViewAll={handleViewAll} />
      <FlatList
        data={blogPosts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  listContainer: {
    paddingLeft: 0,
  },
  postCard: {
    width: 250,
    marginRight: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postImage: {
    width: '100%',
    height: 150,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    resizeMode: 'cover',
  },
  postInfo: {
    padding: 10,
  },
  postTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5,
  },
  postMeta: {
    fontSize: 12,
  },
});

export default BlogPosts;
