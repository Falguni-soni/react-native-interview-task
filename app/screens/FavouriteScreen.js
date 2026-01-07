import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { FontAwesome } from '@react-native-vector-icons/fontawesome';
import { moderateScale } from 'react-native-size-matters';

import Header from '../components/CustomHeader';
import { COLORS } from '../theme/color';

const FavoriteScreen = () => {
  const favorites = useSelector(state => state.favorite.favorites);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item?.event_profile_img }} style={styles.image} />

      <View style={styles.content}>
        {/* Title Row */}
        <View style={styles.titleRow}>
          <Text style={styles.title}>{item?.event_name}</Text>
          <Image
            source={require('../assets/images/rightArrow.png')}
            style={styles.arrow}
            resizeMode="contain"
          />
        </View>

        {/* Date & Location */}
        <View style={styles.rowBetween}>
          <Text style={styles.date}>
            {item?.readable_from_date} - {item?.readable_to_date}
          </Text>
          <Text style={styles.location}>
            {item?.city}, {item?.country}
          </Text>
        </View>

        {/* Price */}
        <Text style={styles.price}>
          €{item?.event_price_from} - €{item?.event_price_to}
        </Text>

        {/* Tags & Actions */}
        <View style={styles.bottomRow}>
          <View style={styles.tagsRow}>
            {item?.keywords?.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <View style={styles.actionRow}>
            <Image
              source={require('../assets/images/share.png')}
              style={styles.shareIcon}
              resizeMode="contain"
            />
            <FontAwesome
              name="heart"
              size={moderateScale(22)}
              color={COLORS.green}
              style={styles.favoriteIcon}
            />
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={favorites}
        keyExtractor={item => item.event_date_id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No favorite events yet</Text>
          </View>
        }
      />
    </View>
  );
};

export default FavoriteScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  list: {
    paddingHorizontal: 16,
    flexGrow: 1,
    paddingTop: moderateScale(18),
  },
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: moderateScale(10),
    marginBottom: 12,
    elevation: 2,
  },
  image: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: 8,
    backgroundColor: '#E5E7EB',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrow: {
    width: moderateScale(15),
    height: moderateScale(15),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#181A1F',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: moderateScale(12),
    color: '#34A853',
    marginTop: 2,
    fontWeight: '500',
  },
  location: {
    fontSize: moderateScale(11),
    color: '#828282',
    fontWeight: '500',
  },
  price: {
    fontSize: moderateScale(11),
    color: '#828282',
    marginTop: 2,
    fontWeight: '500',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 6,
    flex: 0.8,
  },
  tag: {
    backgroundColor: '#F5F7FC',
    paddingHorizontal: moderateScale(8),
    paddingVertical: moderateScale(4),
    borderRadius: 16,
    marginRight: moderateScale(6),
    marginBottom: moderateScale(6),
  },
  tagText: {
    fontSize: 12,
    color: '#374151',
  },
  actionRow: {
    flex: 0.2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  shareIcon: {
    width: moderateScale(20),
    height: moderateScale(20),
  },
  favoriteIcon: {
    marginLeft: moderateScale(10),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontWeight: '600',
    fontSize: moderateScale(15),
    color: COLORS.black,
  },
});
