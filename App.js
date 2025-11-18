import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Flexcomp from './components/Flexcomp';
import FlexDirectionBasics from './components/FlexDirectionBasics';
import DirectionLayout from './components/DirectionLayout';
import JustifyContentBasics from './components/JustifyContentBasics';
import AlignItemsLayout from './components/AlignItemsLayout';
import AlignSelfLayout from './components/AlignSelfLayout';
import AlignContentLayout from './components/AlignContentLayout';
import FlexWrapLayout from './components/FlexWrapLayout';
import FlexBGS from './components/FlexBGS';
import RowGapAndColumnGap from './components/RowGapColunmGap';
import WidthHeightBasics from './components/WidthHeightBasics';
import PositionLayout from './components/PositionLayout';

export default function App() {
  return (
    <SafeAreaProvider>
      <ScrollView>
        <View style={{height: 600}}>
          <Flexcomp />
        </View>
        <View>
          <FlexDirectionBasics style={{height: 600}}/>
        </View>
        <View>
          <DirectionLayout style={{height: 600}} />
        </View>
        <View>
          <JustifyContentBasics style={{height: 600}}/>
        </View>
        <View>
          <AlignItemsLayout />
        </View>
        <View>
          <AlignSelfLayout />
        </View>
        <View>
          <AlignContentLayout/>
        </View>
        <View>
          <FlexWrapLayout/>
        </View>
        <View>
          <FlexBGS/>
        </View>
        <View>
          <RowGapAndColumnGap/>
        </View>
        <View>
          <WidthHeightBasics/>
        </View>
        <View>
          <PositionLayout/>
        </View>
      </ScrollView>
    </SafeAreaProvider>
    
  );
}