import { useEffect, useState } from 'react'
import { 
    ActivityIndicator, 
    FlatList, 
    StyleSheet, 
    Text, 
    View 
} from 'react-native'

const url = 'http://localhost:8000/api/employees'

const Body = () => {
    const [employees, setEmployees] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error('Hiba! történt az adatok lekérdezésekor!')
                }
                const result = await response.json()
                setEmployees(result.data)                
            }catch (err: any) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchEmployees()
    }, [])

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0000ff" />
                <Text>Dolgozók betöltése...</Text>
            </View>
        )
    }

    if(error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Hiba: {error}</Text>
            </View>
        )
    }
  return (
    <View>
      <Text>Body</Text>
      <FlatList 
        data={employees}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({item}) => (
            <View style={styles.card}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.city}>{item.city}</Text>
            </View>
        )}
      />
    </View>
  )
}

export default Body

const styles = StyleSheet.create({
center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  errorText: { color: 'red', fontSize: 16 },
  card: { padding: 15, borderBottomWidth: 1, borderColor: '#ddd' },
  name: { fontSize: 18, fontWeight: 'bold' },
  city: { fontSize: 14, color: '#666' },
})