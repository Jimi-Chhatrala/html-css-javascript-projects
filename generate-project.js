const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const ignoredFolders = new Set(['.git', 'node_modules']);
const previewImageExtensions = new Set(['.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp']);
const technologyByExtension = new Map([
  ['.htm', 'HTML'],
  ['.html', 'HTML'],
  ['.css', 'CSS'],
  ['.js', 'JavaScript'],
  ['.cjs', 'JavaScript'],
  ['.mjs', 'JavaScript'],
]);
const technologyOrder = ['HTML', 'CSS', 'JavaScript'];

function titleFromFolder(folderName) {
  const parts = folderName.split('-').filter((part) => part && !/^\d+$/.test(part));

  return parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function findTechnologies(projectPath) {
  const foundTechnologies = new Set();

  function scanDirectory(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!ignoredFolders.has(entry.name)) {
          scanDirectory(path.join(directory, entry.name));
        }
        continue;
      }

      const technology = technologyByExtension.get(path.extname(entry.name).toLowerCase());
      if (technology) {
        foundTechnologies.add(technology);
      }
    }
  }

  scanDirectory(projectPath);
  return technologyOrder.filter((technology) => foundTechnologies.has(technology));
}

const projects = fs
  .readdirSync(rootDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !ignoredFolders.has(entry.name))
  .map((entry) => {
    const folderName = entry.name;
    const projectPath = path.join(rootDir, folderName);
    const hasIndexFile = fs.existsSync(path.join(projectPath, 'index.html'));

    if (!hasIndexFile) {
      return null;
    }

    let previewImages = [];
    const previewDirectory = path.join(projectPath, 'images', 'preview_image');

    if (fs.existsSync(previewDirectory) && fs.statSync(previewDirectory).isDirectory()) {
      previewImages = fs
        .readdirSync(previewDirectory, { withFileTypes: true })
        .filter(
          (entry) =>
            entry.isFile() && previewImageExtensions.has(path.extname(entry.name).toLowerCase()),
        )
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b))
        .map((fileName) => `${folderName}/images/preview_image/${fileName}`);
    }

    return {
      name: titleFromFolder(folderName) || folderName,
      folder: folderName,
      description: 'Project built with HTML, CSS, and JavaScript.',
      tags: findTechnologies(projectPath),
      previewImages,
    };
  })
  .filter(Boolean)
  .sort((a, b) => a.folder.localeCompare(b.folder));

const output = `window.projects = ${JSON.stringify(projects, null, 2)};\n`;
fs.writeFileSync(path.join(rootDir, 'projects-data.js'), output);
console.log(`Generated ${projects.length} project card(s).`);
