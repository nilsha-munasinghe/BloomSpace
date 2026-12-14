import React from 'react';
import { ImageBackground, Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Neon Auth sign-in and account-creation interface.
export default function AuthModal({
  authVisible,
  setAuthVisible,
  authUser,
  authMode,
  setAuthMode,
  authName,
  setAuthName,
  authEmail,
  setAuthEmail,
  authPassword,
  setAuthPassword,
  authPasswordVisible,
  setAuthPasswordVisible,
  authError,
  authLoading,
  submitAuthForm,
  styles,
}) {
  return (
<Modal
  visible={authVisible}
  animationType="fade"
  transparent={false}
  statusBarTranslucent
  onRequestClose={() => { if (authUser) setAuthVisible(false); }}
>
  <ImageBackground
    source={{ uri: 'https://images.unsplash.com/photo-1762146954502-67ab406a2b52?auto=format&fit=crop&w=1200&q=85' }}
    resizeMode="cover"
    style={styles.authScreen}
  >
    <View style={styles.authBackdropTint} />
    <ScrollView
      contentContainerStyle={styles.authScrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.authDecorTop}>
        <Text style={styles.authDecorFlower}>✿</Text>
        <Text style={styles.authDecorPetal}>✧</Text>
      </View>
      <View style={styles.authCard}>
        <View style={styles.authTopRow}>
          <View style={styles.authBrandLockup}>
            <View style={styles.authLogo}><Text style={styles.authLogoText}>✿</Text></View>
            <View>
              <Text style={styles.authBrandName}>BloomSpace</Text>
              <Text style={styles.authBrandCaption}>BOTANICAL ATELIER</Text>
            </View>
          </View>
          {authUser ? (
            <TouchableOpacity
              style={styles.authCloseButton}
              onPress={() => setAuthVisible(false)}
              accessibilityRole="button"
              accessibilityLabel="Close sign in"
            >
              <Text style={styles.authCloseText}>×</Text>
            </TouchableOpacity>
          ) : <View style={styles.authCloseButton}><Text style={styles.authCloseText}>✿</Text></View>}
        </View>

        <Text style={styles.authEyebrow}>WELCOME TO YOUR LITTLE GARDEN</Text>
        <Text style={styles.authTitle}>{authMode === 'login' ? 'Welcome back' : 'Create your account'}</Text>
        <Text style={styles.authSubtitle}>
          {authMode === 'login'
            ? 'Sign in and continue growing with BloomSpace.'
            : 'Join BloomSpace and keep your favourite blooms close.'}
        </Text>

        <View style={styles.authModeSwitch}>
          <TouchableOpacity
            style={[styles.authModeButton, authMode === 'login' && styles.authModeButtonActive]}
            onPress={() => { setAuthMode('login'); setAuthError(''); }}
          >
            <Text style={[styles.authModeText, authMode === 'login' && styles.authModeTextActive]}>Log in</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.authModeButton, authMode === 'signup' && styles.authModeButtonActive]}
            onPress={() => { setAuthMode('signup'); setAuthError(''); }}
          >
            <Text style={[styles.authModeText, authMode === 'signup' && styles.authModeTextActive]}>Sign up</Text>
          </TouchableOpacity>
        </View>

        {authMode === 'signup' ? (
          <>
            <Text style={styles.authFieldLabel}>YOUR NAME</Text>
            <TextInput
              value={authName}
              onChangeText={setAuthName}
              placeholder="Enter your name"
              placeholderTextColor="#A98C99"
              style={styles.authInput}
              autoCapitalize="words"
              returnKeyType="next"
            />
          </>
        ) : null}

        <Text style={styles.authFieldLabel}>EMAIL ADDRESS</Text>
        <TextInput
          value={authEmail}
          onChangeText={setAuthEmail}
          placeholder="you@example.com"
          placeholderTextColor="#A98C99"
          style={styles.authInput}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <Text style={styles.authFieldLabel}>PASSWORD</Text>
        <View style={styles.authPasswordWrap}>
          <TextInput
            value={authPassword}
            onChangeText={setAuthPassword}
            placeholder="At least 8 characters"
            placeholderTextColor="#A98C99"
            style={styles.authPasswordInput}
            secureTextEntry={!authPasswordVisible}
            autoCapitalize="none"
            returnKeyType="done"
          />
          <TouchableOpacity onPress={() => setAuthPasswordVisible((value) => !value)}>
            <Text style={styles.authShowPassword}>{authPasswordVisible ? 'HIDE' : 'SHOW'}</Text>
          </TouchableOpacity>
        </View>

        {authError ? (
          <View style={styles.authErrorBox}>
            <Text style={styles.authErrorText}>{authError}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={[styles.authSubmitButton, authLoading && styles.authSubmitButtonDisabled]}
          onPress={submitAuthForm}
          disabled={authLoading}
          accessibilityRole="button"
        >
          <Text style={styles.authSubmitText}>
            {authLoading ? 'Please wait...' : authMode === 'login' ? 'Sign in to BloomSpace' : 'Create my account'}  →
          </Text>
        </TouchableOpacity>

        <Text style={styles.authSwitchPrompt}>
          {authMode === 'login' ? 'New to BloomSpace? ' : 'Already have an account? '}
          <Text
            style={styles.authSwitchLink}
            onPress={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthError(''); }}
          >
            {authMode === 'login' ? 'Create an account' : 'Log in'}
          </Text>
        </Text>
        <View style={styles.authSecurityNote}>
          <Text style={styles.authSecurityIcon}>♡</Text>
          <Text style={styles.authFootnote}>Secure account access powered by Neon Auth.</Text>
        </View>
      </View>
      <Text style={styles.authBottomCaption}>LET YOUR LITTLE GARDEN GROW</Text>
    </ScrollView>
  </ImageBackground>
</Modal>
  );
}
