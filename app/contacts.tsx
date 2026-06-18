import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Contacts from 'expo-contacts/legacy';
import { usePermissions } from '../hooks/usePermissions';

type SimpleContact = {
  id: string;
  name: string;
  phone?: string;
};

export default function ContactsScreen() {
  const { check, showDeniedAlert } = usePermissions();
  const [granted, setGranted] = useState<boolean | null>(null);
  const [contacts, setContacts] = useState<SimpleContact[]>([]);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualContact, setManualContact] = useState<SimpleContact | null>(null);

  useEffect(() => {
    check('contacts').then((state) => {
      setGranted(state === 'granted');
      if (state !== 'granted') {
        showDeniedAlert('contacts');
      }
    });
  }, [check, showDeniedAlert]);

  const loadContacts = async () => {
    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
      pageSize: 30,
    });
    const list: SimpleContact[] = data
      .filter((contact) => contact.name)
      .map((contact) => ({
        id: contact.id ?? contact.name ?? 'sin-id',
        name: contact.name ?? 'Sin nombre',
        phone: contact.phoneNumbers?.[0]?.number,
      }));
    setContacts(list);
  };

  const saveManualContact = () => {
    const name = manualName.trim();
    if (name) {
      setManualContact({ id: 'manual', name, phone: manualPhone.trim() });
    }
  };

  if (granted === null) {
    return (
      <View style={styles.container}>
        <Text>Verificando permiso...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {granted && (
        <View style={styles.box}>
          <Button title="Cargar contactos" onPress={loadContacts} />
          <FlatList
            data={contacts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Text style={styles.contact}>
                {item.name}{item.phone && ` - ${item.phone}`}
              </Text>
            )}
          />
        </View>
      )}

      {!granted && (
        <View style={styles.box}>
          <Text style={styles.message}>
            Permiso de contactos denegado. Alternativa: cargá un contacto manualmente.
          </Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre"
            value={manualName}
            onChangeText={setManualName}
          />
          <TextInput
            style={styles.input}
            placeholder="Teléfono"
            value={manualPhone}
            onChangeText={setManualPhone}
            keyboardType="phone-pad"
          />
          <Button title="Guardar contacto" onPress={saveManualContact} />
          {manualContact && (
            <Text style={styles.contact}>
              {manualContact.name}{manualContact.phone && ` - ${manualContact.phone}`}
            </Text>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  box: { flex: 1, gap: 12 },
  message: { fontSize: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, fontSize: 15 },
  contact: { fontSize: 15, paddingVertical: 6 },
});
