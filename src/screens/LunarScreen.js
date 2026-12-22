import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { C, s } from '../constants/theme';
import { LUNAR_DAYS } from '../constants/data';
import { getLunarDay, getTithiName } from '../utils/timeMath';
import AppHeader from '../components/AppHeader';

// Tithis with a special observance, highlighted in the calendar.
const SPECIAL = { 11:'🙏', 14:'🔱' };
const specialIcon = (day, paksha) => day === 15 ? (paksha === 'shukla' ? '🌕' : '🌑') : SPECIAL[day];

const WEEKDAYS = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function LunarScreen({ config }) {
  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth(), today = now.getDate();
  const [selectedDate, setSelectedDate] = useState(today);

  // One cell per calendar date of the current month, Monday first.
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const dates = Array.from({ length:new Date(year, month+1, 0).getDate() }, (_, i) => {
    const { day, paksha } = getLunarDay(config.sunriseMin, new Date(year, month, i+1));
    const info = LUNAR_DAYS.find(x => x.day === day);
    return { ...info, date:i+1, paksha, name:getTithiName(day, paksha), icon:specialIcon(day, paksha) };
  });
  const label  = d => `${d.paksha==='shukla'?'Shukla':'Krishna'} ${d.name}`;
  const detail = dates[selectedDate-1] || dates[today-1];

  const renderCard = (d, title) => (
    <View style={[s.card,{borderColor:d.nadi==='ida'?'#2a4a7a':'#6a3a1a',borderWidth:1}]}>
      <Text style={{fontSize:12,color:C.muted,textTransform:'uppercase',letterSpacing:1,marginBottom:6}}>{title}</Text>
      <Text style={{fontSize:20,color:C.gold,fontWeight:'500',marginBottom:4}}>{d.icon || d.emoji}  {label(d)}</Text>
      <Text style={{fontSize:14,color:d.nadi==='ida'?C.blue:C.orange,marginBottom:10,fontStyle:'italic'}}>{d.meaning}</Text>
      {d.desc && <Text style={{fontSize:13,color:'#a08ab0',lineHeight:20,marginBottom:10}}>{d.desc}</Text>}
      <Text style={{fontSize:13,color:C.muted,marginBottom:10}}>{d.nadi==='ida'?'🌙 Ida Nadi dominates · cool, lunar energy':'☀️ Pingala Nadi dominates · warm, solar energy'}</Text>
      <View style={{flexDirection:'row',gap:10}}>
        <View style={[s.lunarDDBox,{backgroundColor:C.greenBg,borderColor:C.greenBorder}]}>
          <Text style={{fontSize:11,color:C.green,fontWeight:'500',marginBottom:4}}>✓ FAVOR</Text>
          {d.favor.map((x,i)=><Text key={i} style={{fontSize:12,color:'#7ac0a0',lineHeight:18}}>• {x}</Text>)}
        </View>
        <View style={[s.lunarDDBox,{backgroundColor:C.redBg,borderColor:C.redBorder}]}>
          <Text style={{fontSize:11,color:C.red,fontWeight:'500',marginBottom:4}}>✕ AVOID</Text>
          {d.avoid.map((x,i)=><Text key={i} style={{fontSize:12,color:'#c08080',lineHeight:18}}>• {x}</Text>)}
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView style={{flex:1,backgroundColor:C.bg}}>
      <AppHeader subtitle="Lunar Cycle Guide"/>

      <View style={s.card}>
        <Text style={{fontSize:12,color:C.muted,textTransform:'uppercase',letterSpacing:1,marginBottom:4}}>Today · {today} {MONTHS[month]}</Text>
        <Text style={{fontSize:20,color:C.gold,fontWeight:'500',marginBottom:12}}>{dates[today-1].icon || dates[today-1].emoji}  {label(dates[today-1])}</Text>
        <View style={{flexDirection:'row',marginBottom:4}}>
          {WEEKDAYS.map(w=><Text key={w} style={{width:`${100/7}%`,textAlign:'center',fontSize:11,color:C.muted}}>{w}</Text>)}
        </View>
        <View style={{flexDirection:'row',flexWrap:'wrap'}}>
          {Array.from({ length:blanks }, (_, i)=><View key={'b'+i} style={{width:`${100/7}%`}}/>)}
          {dates.map(d=>(
            <View key={d.date} style={{width:`${100/7}%`,padding:2}}>
              <TouchableOpacity
                onPress={()=>setSelectedDate(d.date)}
                style={[
                  s.lunarCell,
                  d.nadi==='ida'?{backgroundColor:C.blueBg,borderColor:'#2a4a7a'}:{backgroundColor:C.orangeBg,borderColor:'#6a3a1a'},
                  d.icon&&{backgroundColor:C.purple},
                  d.date===selectedDate&&{borderWidth:2,borderColor:C.goldLight},
                  d.date===today&&{borderWidth:2,borderColor:C.gold},
                ]}>
                <Text style={{fontSize:14,fontWeight:'500',color:d.nadi==='ida'?C.blue:C.orange}}>{d.date}</Text>
                <Text style={{fontSize:12,color:C.goldLight}}>{d.icon || d.day}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
        <View style={{flexDirection:'row',flexWrap:'wrap',gap:10,marginTop:10}}>
          <Text style={{fontSize:12,color:C.blue}}>🔵 Ida</Text>
          <Text style={{fontSize:12,color:C.orange}}>🟠 Pingala</Text>
          <Text style={{fontSize:12,color:C.muted}}>🙏 Ekadashi</Text>
          <Text style={{fontSize:12,color:C.muted}}>🔱 Chaturdashi</Text>
          <Text style={{fontSize:12,color:C.muted}}>🌕 Purnima</Text>
          <Text style={{fontSize:12,color:C.muted}}>🌑 Amavasya</Text>
        </View>
      </View>

      {renderCard(detail, (detail.date===today ? '● Today' : '● Selected')+` · ${detail.date} ${MONTHS[month]}`)}
    </ScrollView>
  );
}
