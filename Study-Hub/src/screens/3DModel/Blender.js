import React, {useState, useEffect} from 'react';
import {View, Text, Button, Platform} from 'react-native';
import OpenAI from 'openai';
import ImageToBase64 from 'react-native-image-base64';
import AsyncStorage from '@react-native-async-storage/async-storage';

const apiKey = '';

const Blender = () => {
  const [description, setDescription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const encodeImageToBase64 = async () => {
      try {
        const imagePath =
          'https://www.boardinfinity.com/blog/content/images/2023/04/Linked-list-java.png';
        const base64Image = await ImageToBase64.getBase64String(imagePath);
        getDescriptions(base64Image, imagePath);
      } catch (error) {
        console.error('Error encoding image:', error);
        setError('Failed to encode image.');
        setLoading(false); // Set loading to false on error
      }
    };

    const getDescriptions = async (base64Image, imagePath) => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          'https://api.openai.com/v1/chat/completions',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: 'gpt-4-vision-preview',
              messages: [
                {
                  role: 'user',
                  content: [
                    {
                      type: 'text',
                      text: 'give complete description of image in form of properly formatted json, include nodes and their values',
                    },
                    {
                      type: 'image_url',
                      image_url: {
                        url: `data:image/jpeg;base64,${base64Image}`,
                      },
                    },
                  ],
                },
              ],
              max_tokens: 300,
            }),
          },
        );

        const responseData = await response.json();
        setDescription(responseData.choices[0].message.content);

        // Save description to AsyncStorage
        await saveDescriptionToStorage(responseData.choices[0].message.content);
      } catch (error) {
        console.error('Error getting image descriptions:', error);
        setError(
          'Failed to retrieve descriptions. Please check your API key or network connection.',
        );
      } finally {
        setLoading(false);
      }
    };

    encodeImageToBase64();
  }, []);

  const saveDescriptionToStorage = async description => {
    try {
      const fileName = `image_description_${Date.now()}`;
      await AsyncStorage.setItem(fileName, JSON.stringify(description));
      console.log('Description saved to storage:', fileName);
    } catch (error) {
      console.error('Error saving description to storage:', error);
    }
  };

  return (
    <View>
      {loading && <Text>Loading image descriptions...</Text>}
      {error && <Text style={{color: 'red'}}>{error}</Text>}
      {description && (
        <View>
          <Text>Description: {description}</Text>
          {/* Button to reload */}
          <Button title="Reload" onPress={() => encodeImageToBase64()} />
        </View>
      )}
    </View>
  );
};

export default Blender;
