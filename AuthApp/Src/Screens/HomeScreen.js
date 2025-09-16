import React, {useState} from "react";
import { View, Image, StyleSheet, FlatList, TouchableOpacity, TextInput } from "react-native";
import { useNavigation } from "@react-navigation/native";
// import { ThemeContext } from "../../../AuthApp/Src/Screens/Theme/ThemeContext";

const phones = [{
    id: 1,
    company: "Apple",
    Image: require("../../../AuthApp/Assets/Logo/apple-logo.png")
    // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 2,
    company: "Samsung",
    Image: require("../../../AuthApp/Assets/Logo/samsung.png")
  // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 3,
    company: "Oppo",
    Image: require("../../../AuthApp/Assets/Logo/oppo.png")
    // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 4,
    company: "Vivo",
    Image: require("../../../AuthApp/Assets/Logo/vivo.png")
      // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 5,
    company: "Nokia",
    Image: require("../../../AuthApp/Assets/Logo/nokia.png")
  // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 6,
    company: "Xiaomi",
    Image: require("../../../AuthApp/Assets/Logo/xiaomi.png")
  //  imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 7,
    company: "Asus",
    Image: require("../../../AuthApp/Assets/Logo/asus.png")
    // imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
},
{
    id: 8,
    company: "OnePlus",
    Image: require("../../../AuthApp/Assets/Logo/one-plus.png")
  //  imageURL: "https://blogassets.airtel.in/wp-content/uploads/2024/09/mika-baumeister-vI8_06RmSC0-unsplash.jpg"
}
]


const HomeScreen = () => {

    const [search, setsearch] = useState ('');
    const navigation = useNavigation();
    // const {colors} = useContext(ThemeContext)

    const filterdePhones = phones.filter((phones) => phones.company.toLowerCase().includes(search.toLowerCase()))
    // const [ count, setCount ] = useState(null)

    // useEffect(() => {
    //     const interval = setInterval (() => {
    //         setCount(prevCount => prevCount + 1)
    //     }, 1000)
    //     return () => clearInterval(interval)
    // }, [])

    const renderItem = ({item}) => (
        <TouchableOpacity style={styles.card}
            onPress={() => navigation.navigate("Detail", {phones: item})}
        >
            <Image style={styles.image} 
            source={item.Image}
            // source={item.imageURL}
            />
            {/* <Text style={styles.text}>{item.company}</Text> */}
        </TouchableOpacity>
    )

    return(
        <View style={styles.container}>
            {/* <Image style={styles.image} source={require("../../../AuthApp/Assets/logo.png")}/>
            <Text style={styles.text}>Counter:{count}</Text> */}
            <TextInput
                placeholder="Search"
                value={search}
                onChangeText={(text) => setsearch(text)}
                style= {styles.searchInput}
           />
            <FlatList
                data={filterdePhones}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                numColumns={2}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  container: {
        flex: 1,
        backgroundColor: "#ffffff"
  },
  list: {
    padding: 10,
  },
  card: {
    // backgroundColor: "#fff",
    // borderRadius: 12,
    // marginBottom: 15,
    // padding: 15,
    // alignItems: "center",
    // elevation: 5,
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    width: '48%',
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  searchInput: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 16,
    margin: 15,
    fontSize: 16,
    backgroundColor: '#f0f0f0',
  }
})

export default HomeScreen