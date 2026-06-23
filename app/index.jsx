import React,{useStatee} from 'react';
import { StyleSheet, Text, TextInput,View } from 'react-native';

const Index = () => {
    const [name, setName] = React.useState('');
    return (

        <View 
        style={styles.container}
        >
            <Text>Hello World</Text>
            <TextInput 
                value={name}
                placeholder="Enter your name"
                onChangeText={setName}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
})

export default Index;
