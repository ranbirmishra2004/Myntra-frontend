import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Modal, Image } from 'react-native';
import { useTheme } from '../../src/hooks/useTheme';
import { coerceBool } from '../../utils/coerceBool';
import { products } from '../../mockData';

const ShoppableTag = ({ tag }) => {
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const product = products[tag.productId];

  return (
    <>
      <Pressable
        style={[styles.tag, { top: `${tag.position.y * 100}%`, left: `${tag.position.x * 100}%` }]}
        onPress={() => setModalVisible(true)}
      >
        <View style={[styles.dot, { backgroundColor: theme.accent, borderColor: theme.primary }]} />
      </Pressable>
      <Modal
        animationType="slide"
        transparent={true}
        visible={coerceBool(modalVisible)}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.modalContent, { backgroundColor: theme.primary }]}>
            <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={{ color: theme.text }}>Close</Text>
            </Pressable>
            <Image source={product.image} style={styles.productImage} />
            <Text style={[styles.productName, { color: theme.text }]}>{product.name}</Text>
            <Text style={[styles.productBrand, { color: theme.text }]}>{product.brand}</Text>
            <Text style={[styles.productPrice, { color: theme.text }]}>{product.price}</Text>
            <Pressable style={[styles.addButton, { backgroundColor: theme.accent }]}>
              <Text style={[styles.addButtonText, { color: theme.primary }]}>ADD TO BAG</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  tag: {
    position: 'absolute',
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  closeButton: {
    alignSelf: 'flex-end',
  },
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  productBrand: {
    fontSize: 16,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  addButton: {
    padding: 15,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    fontWeight: 'bold',
  },
});

export default ShoppableTag;