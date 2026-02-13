import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useTheme } from '../../src/hooks/useTheme';
import { creators } from '../../mockData';
import ShoppableTag from './ShoppableTag';

const StudioPostCard = ({ post, navigation }) => {
  const { theme } = useTheme();
  const [liked, setLiked] = useState(false);
  const creator = creators[post.creatorId];

  // Defensive check for creator and avatar
  if (!creator || !creator.avatar) {
    console.warn(`Creator or avatar missing for post ID: ${post.id}`);
    return null;
  }

  // Determine videoSource unconditionally at the top level
  const videoSource = (post.type === 'video' && typeof post.source === 'string')
    ? { uri: post.source }
    : null;

  // Call useVideoPlayer unconditionally at the top level, but only if not on web
  const player = Platform.OS !== 'web' && videoSource ? useVideoPlayer(videoSource, (player) => {
    player.rate = 1.0;
    player.volume = 1.0;
    player.muted = false;
    player.loop = true;
    player.play();
  }) : null;

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <Pressable style={styles.header} onPress={() => navigation.navigate('ProfileScreen', { userId: post.creatorId })}>
        <Image source={creator.avatar} style={styles.avatar} />
        <Text style={[styles.creatorName, { color: theme.text }]}>{creator.name}</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('PostDetailScreen', { postId: post.id })}>
        {post.source ? (
          post.type === 'image' ? (
            <Image source={post.source} style={styles.postImage} />
          ) : (
            post.type === 'video' && Platform.OS !== 'web' && player ? (
              <VideoView
                key={post.id}
                player={player}
                style={styles.postImage}
              />
            ) : (
              <View style={styles.postImage}><Text style={{color: theme.text}}>Video not supported on web</Text></View>
            )
          )
        ) : (
          <Text>Content missing for post ID: {post.id}</Text>
        )}
      </Pressable>
      {post.shoppableTags.map((tag, index) => (
        <ShoppableTag key={index} tag={tag} />
      ))}
      <View style={styles.actions}>
        <Pressable onPress={() => setLiked(!liked)}>
          <Feather name="heart" size={28} color={liked ? theme.accent : theme.text} />
        </Pressable>
        <Pressable>
          <Feather name="message-circle" size={28} color={theme.text} style={styles.actionIcon} />
        </Pressable>
        <Pressable>
          <Feather name="bookmark" size={28} color={theme.text} style={styles.actionIcon} />
        </Pressable>
        <Pressable>
          <Feather name="share" size={28} color={theme.text} style={styles.actionIcon} />
        </Pressable>
      </View>
      <Text style={[styles.likes, { color: theme.text }]}>{post.likes} likes</Text>
      <Text style={[styles.caption, { color: theme.text }]}>{post.caption}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  creatorName: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  postImage: {
    width: '100%',
    height: 500,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  actions: {
    flexDirection: 'row',
    padding: 15,
  },
  actionIcon: {
    marginLeft: 20,
  },
  likes: {
    fontWeight: 'bold',
    paddingHorizontal: 15,
  },
  caption: {
    paddingHorizontal: 15,
    marginTop: 5,
  },
});

export default StudioPostCard;

