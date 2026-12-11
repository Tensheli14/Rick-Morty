import { Tabs } from "expo-router";
 export default function TabsLayout() { 
  return (
  <Tabs>      
    <Tabs.Screen name="index" options={{ title: "index" }} /> 
    <Tabs.Screen name="Recrutement" options={{ title: "Recrutement" }} />    
  </Tabs>); }