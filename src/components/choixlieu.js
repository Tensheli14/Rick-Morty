import { getLocations } from './difficulte';
import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';

function ChoixLieu() {

  const [location, setLocation] = useState(null);

  useEffect(() => {
    async function choisirLieu() {
      const locations = await getLocations();

      const randomIndex = Math.floor(
        Math.random() * locations.length
      );

      setLocation(locations[randomIndex]);
    }

    choisirLieu();
  }, []);

  return (
    <View>
      {location && (
        <View>
          <Text>nom : {location.name}</Text>
          <Text>type du lieu : {location.type}</Text>
          <Text>dimension : {location.dimension}</Text>
          <Text>Difficulté : {location.difficulty}</Text>
        </View>
      )}
    </View>
  );
}

export default ChoixLieu;