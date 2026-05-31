import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { HumanOSColors, HumanOSSpacing, HumanOSTypography } from '@/constants/humanos-theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.tabSlot} />
      <TabList style={styles.tabList}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton iconType="home">Home</TabButton>
        </TabTrigger>
        <TabTrigger name="reflections" href="/reflections" asChild>
          <TabButton iconType="reflections">Reflections</TabButton>
        </TabTrigger>
        <TabTrigger name="companion" href="/companion" asChild>
          <TabButton iconType="companion">Companion</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

type IconType = 'home' | 'reflections' | 'companion';

function TabButton({
  children,
  isFocused,
  iconType,
  ...props
}: TabTriggerSlotProps & { iconType: IconType }) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.tabButton, pressed && styles.pressed]}>
      <View style={[styles.iconBase, isFocused && styles.iconBaseFocused]}>
        <View
          style={[
            styles.iconShape,
            iconType === 'home' && styles.homeIcon,
            iconType === 'reflections' && styles.reflectionsIcon,
            iconType === 'companion' && styles.companionIcon,
          ]}
        />
      </View>
      <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>{children}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tabSlot: {
    flex: 1,
    paddingBottom: HumanOSSpacing.tabBarHeight + 28,
  },
  tabList: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: HumanOSSpacing.tabBarBottom,
    height: HumanOSSpacing.tabBarHeight,
    borderRadius: 38,
    borderWidth: 1,
    borderColor: HumanOSColors.tabBarBorder,
    backgroundColor: HumanOSColors.tabBar,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 14,
    shadowColor: HumanOSColors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 26,
    elevation: 12,
  },
  pressed: {
    opacity: 0.75,
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
    paddingVertical: 10,
    borderRadius: 22,
  },
  iconBase: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: HumanOSColors.glassBorder,
    backgroundColor: HumanOSColors.glassHighlight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  iconBaseFocused: {
    borderColor: HumanOSColors.glassBorderBright,
    backgroundColor: HumanOSColors.accentMuted,
  },
  iconShape: {
    backgroundColor: HumanOSColors.tabIcon,
  },
  homeIcon: {
    width: 13,
    height: 13,
    borderRadius: 3,
  },
  reflectionsIcon: {
    width: 14,
    height: 9,
    borderRadius: 4,
  },
  companionIcon: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  tabLabel: {
    color: HumanOSColors.tabLabel,
    fontSize: HumanOSTypography.tabLabel,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  tabLabelFocused: {
    color: HumanOSColors.tabLabelFocused,
    fontWeight: '600',
  },
});
