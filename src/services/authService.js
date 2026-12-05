const {
  createUserWithEmailAndPassword,
  getAuth,
  updateProfile,
  signInWithEmailAndPassword,
} = require('@react-native-firebase/auth');

exports.registerUserService = async ({ name, email, password }) => {
  try {
    const response = await createUserWithEmailAndPassword(
      getAuth(),
      email,
      password,
    );

    const user = response.user;

    await updateProfile(user, { displayName: name });

    return {
      uid: response.user.uid,
      name: response.user.displayName,
      email: response.user.email,
    };
  } catch (error) {
    console.log('err', error);
  }
};

exports.loginUserService = async ({ email, password }) => {
  try {
    const response = await signInWithEmailAndPassword(
      getAuth(),
      email,
      password,
    );
    return {
      uid: response.user.uid,
      name: response.user.displayName,
      email: response.user.email,
    };
  } catch (error) {
    console.log('err', error);
  }
};
