const fs = require('fs/promises');
const path = require('path');

const dirPath = path.join(__dirname, 'demo-dir');
const renamedDirPath = path.join(__dirname, 'demo-dir-renamed');
const sampleFilePath = path.join(dirPath, 'sample.txt');

async function runDirectoryCRUD() {
  try {
    // CREATE directory
    await fs.mkdir(dirPath, { recursive: true });
    console.log('Directory created: demo-dir');

    // Create a file inside the directory
    await fs.writeFile(sampleFilePath, 'Hello inside demo-dir!', 'utf-8');

    // READ directory contents
    const entries = await fs.readdir(dirPath);
    console.log('Directory contents:', entries);

    // UPDATE (rename) directory
    await fs.rename(dirPath, renamedDirPath);
    console.log('Directory renamed to: demo-dir-renamed');

    // Verify renamed directory contents
    const updatedEntries = await fs.readdir(renamedDirPath);
    console.log('Renamed directory contents:', updatedEntries);

    // DELETE directory recursively
    await fs.rm(renamedDirPath, { recursive: true, force: true });
    console.log('Directory deleted: demo-dir-renamed');
  } catch (error) {
    console.error('Directory operation failed:', error.message);
  }
}

runDirectoryCRUD();
