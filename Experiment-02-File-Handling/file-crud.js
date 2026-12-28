const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'notes.txt');

async function runFileCRUD() {
  try {
    // CREATE
    await fs.writeFile(filePath, 'FSD Workshop-I', 'utf-8');
    console.log('File created.');

    // READ (original)
    const originalContent = await fs.readFile(filePath, 'utf-8');
    console.log('Original content:');
    console.log(originalContent);

    // UPDATE (append)
    await fs.appendFile(
      filePath,
      '\nLearning Node.js file system module.',
      'utf-8'
    );

    // READ (updated)
    const updatedContent = await fs.readFile(filePath, 'utf-8');
    console.log('\nUpdated content:');
    console.log(updatedContent);

    // DELETE
    await fs.unlink(filePath);
    console.log('\nFile deleted.');

    // VERIFY deletion
    try {
      await fs.access(filePath);
      console.log('\nVerification: notes.txt still exists.');
    } catch {
      console.log(
        '\nVerification: notes.txt is no longer present after the program completes.'
      );
    }
  } catch (error) {
    console.error('File operation failed:', error.message);
  }
}

runFileCRUD();
