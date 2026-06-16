import {RNFS} from 'react-native-fs';
import {Platform} from 'react-native';

const sendBlenderCodeToScript = async blenderCode => {
  try {
    const filePath = `${RNFS.DocumentDirectoryPath}/blender_script.py`;
    await RNFS.writeFile(filePath, blenderCode, 'utf8');
    const command = 'blender'; // Adjust the path as per your Blender installation on Android
    const args = [filePath];
    const {spawn} = require('child_process');
    spawn(command, args);
  } catch (error) {
    console.error('Error invoking Blender script:', error);
  }
};

const invokeBlenderScript = async blenderCode => {
  try {
    const filePath = `${RNFS.DocumentDirectoryPath}/blender_script.py`;
    await RNFS.writeFile(filePath, blenderCode, 'utf8');

    const command = 'blender';

    const args = ['--background', '--python', filePath];

    const {spawn} = require('child_process');
    const blenderProcess = spawn(command, args);

    blenderProcess.stdout.on('data', data => {
      console.log(`Blender stdout: ${data}`);
    });

    blenderProcess.stderr.on('data', data => {
      console.error(`Blender stderr: ${data}`);
    });

    // Wait for Blender process to exit
    await new Promise((resolve, reject) => {
      blenderProcess.on('close', code => {
        if (code === 0) {
          console.log('Blender script execution successful');
          resolve();
        } else {
          reject(
            new Error(`Blender script execution failed with code ${code}`),
          );
        }
      });
    });

    console.log('Blender script execution complete');
  } catch (error) {
    console.error('Error invoking Blender script:', error);
    throw error; // Rethrow the error to handle it in the calling function
  }
};

export {sendBlenderCodeToScript, invokeBlenderScript};
