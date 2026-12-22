import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { C, s } from '../constants/theme';
import AppHeader from '../components/AppHeader';

// Shown in place of a premium screen once the free trial has ended.
export default function LockedScreen({ title, description, iapPrice, iapBusy, requestPremium, restorePremium }) {
  return (
    <ScrollView style={{flex:1,backgroundColor:C.bg}} contentContainerStyle={{flexGrow:1}}>
      <AppHeader subtitle={title}/>
      <View style={[s.freeHomeCenter,{flex:1,justifyContent:'center'}]}>
        <View style={s.freeCard}>
          <Text style={{fontSize:32,marginBottom:8}}>🔒</Text>
          <Text style={s.freeName}>{title}</Text>
          <Text style={s.freeHint}>{description}</Text>
          <TouchableOpacity onPress={requestPremium} disabled={iapBusy} activeOpacity={0.75}
            style={{backgroundColor:C.gold,borderRadius:10,paddingVertical:12,alignItems:'center',alignSelf:'stretch',marginTop:18,opacity:iapBusy?0.6:1}}>
            <Text style={{color:C.bg,fontSize:15,fontWeight:'500'}}>
              {iapBusy ? 'Opening Google Play…' : (iapPrice ? `Unlock — ${iapPrice}` : 'Unlock Premium')}
            </Text>
          </TouchableOpacity>
          <Text style={[s.freeHint,{marginTop:10}]}>One-time purchase, yours forever. No subscription.</Text>
          <TouchableOpacity onPress={() => restorePremium(true)} disabled={iapBusy} activeOpacity={0.6} style={{paddingTop:12}}>
            <Text style={{color:C.muted,fontSize:12,textDecorationLine:'underline'}}>Restore previous purchase</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
