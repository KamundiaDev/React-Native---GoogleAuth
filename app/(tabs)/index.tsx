import React, { useEffect } from 'react';
import { Button, View, Text } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';

WebBrowser.maybeCompleteAuthSession();

// hardcoded — no variables, no room for typos
const redirectUri = 'https://auth.expo.io/@kamundia/googleauth';

export default function App() {

  console.log("Redirect URI:", redirectUri);

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: '1095550577268-rbu4lkdhsmdgimjmsaheiqvj38dp12gi.apps.googleusercontent.com',
    redirectUri,
    scopes: ['openid', 'profile', 'email'],
    responseType: 'token',
  });

  useEffect(() => {
    console.log("Response:", JSON.stringify(response)); // log full response object
    if (response?.type === 'success') {
      const { authentication } = response;
      console.log("Access Token:", authentication?.accessToken);

      fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: { Authorization: `Bearer ${authentication?.accessToken}` },
      })
        .then(res => res.json())
        .then(user => {
          console.log('User:', user);
        })
        .catch(err => console.error('Failed to fetch user:', err));

    } else if (response?.type === 'error') {
      console.error("Auth error:", JSON.stringify(response.error));
    }
  }, [response]);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Login with Google</Text>
      <Button
        title="Sign in with Google"
        disabled={!request}
        onPress={() => promptAsync()}
      />
    </View>
  );
}
