const projectGrid = document.getElementById('project-grid');
const projectSearch = document.getElementById('project-search');
const technologyFilters = document.getElementById('technology-filters');
const projectCount = document.getElementById('project-count');
const projectEmpty = document.getElementById('project-empty');
const projects = Array.isArray(window.projects) ? window.projects : [];
let selectedTechnology = 'all';

function normalizeSearchText(value) {
  return value.toLocaleLowerCase().replace(/[\s_-]+/g, '');
}

function createPreview(project, thumbnailWrapper) {
  const previewImages = Array.isArray(project.previewImages) ? project.previewImages : [];

  if (previewImages.length === 0) {
    const preview = document.createElement('iframe');
    preview.src = `${project.folder}/index.html`;
    preview.title = `${project.name} preview`;
    preview.loading = 'lazy';
    thumbnailWrapper.appendChild(preview);
    return;
  }

  const image = document.createElement('img');
  thumbnailWrapper.appendChild(image);

  let currentIndex = 0;
  const showPreview = () => {
    image.src = previewImages[currentIndex];
    image.alt = `${project.name} preview ${currentIndex + 1} of ${previewImages.length}`;
  };
  showPreview();

  if (previewImages.length === 1) {
    image.alt = `${project.name} preview`;
    return;
  }

  const status = document.createElement('span');
  status.className = 'project-slider-status';
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');

  const changePreview = (direction) => {
    currentIndex = (currentIndex + direction + previewImages.length) % previewImages.length;
    showPreview();
    status.textContent = `${currentIndex + 1} / ${previewImages.length}`;
  };

  const previousButton = document.createElement('button');
  previousButton.className = 'project-slider-button project-slider-button-previous';
  previousButton.type = 'button';
  previousButton.setAttribute('aria-label', `Previous ${project.name} preview`);
  previousButton.textContent = '‹';
  previousButton.addEventListener('click', () => changePreview(-1));

  const nextButton = document.createElement('button');
  nextButton.className = 'project-slider-button project-slider-button-next';
  nextButton.type = 'button';
  nextButton.setAttribute('aria-label', `Next ${project.name} preview`);
  nextButton.textContent = '›';
  nextButton.addEventListener('click', () => changePreview(1));

  status.textContent = `1 / ${previewImages.length}`;
  thumbnailWrapper.append(previousButton, nextButton, status);
}

function createProjectCard(project) {
  const card = document.createElement('article');
  card.className = 'project-card';

  const thumbnailWrapper = document.createElement('div');
  thumbnailWrapper.className = 'project-thumb';

  createPreview(project, thumbnailWrapper);

  const tags = Array.isArray(project.tags) ? project.tags : [];
  if (tags.length > 0) {
    const tagList = document.createElement('ul');
    tagList.className = 'project-tags';

    tags.forEach((tag) => {
      const tagItem = document.createElement('li');
      tagItem.className = 'project-tag';
      tagItem.textContent = tag;
      tagList.appendChild(tagItem);
    });

    thumbnailWrapper.appendChild(tagList);
  }

  const body = document.createElement('div');
  body.className = 'project-body';

  const heading = document.createElement('h2');
  heading.className = 'project-name';
  heading.textContent = project.name;

  const description = document.createElement('p');
  description.className = 'project-description';
  description.textContent = project.description;

  const link = document.createElement('a');
  link.className = 'project-link';
  link.href = `${project.folder}/index.html`;
  link.setAttribute('aria-label', `Open ${project.name}`);
  link.textContent = '→';

  body.append(heading, description, link);
  card.append(thumbnailWrapper, body);
  return card;
}

function renderTechnologyFilters() {
  const tags = [...new Set(projects.flatMap((project) => project.tags || []))].sort((a, b) =>
    a.localeCompare(b),
  );
  const filters = ['all', ...tags];

  filters.forEach((technology) => {
    const button = document.createElement('button');
    button.className = 'technology-filter-button';
    button.type = 'button';
    button.dataset.technology = technology;
    button.textContent = technology === 'all' ? 'All' : technology;
    button.setAttribute('aria-pressed', technology === selectedTechnology);
    if (technology === selectedTechnology) {
      button.classList.add('is-active');
    }

    button.addEventListener('click', () => {
      selectedTechnology = technology;
      technologyFilters.querySelectorAll('button').forEach((filterButton) => {
        const isSelected = filterButton.dataset.technology === selectedTechnology;
        filterButton.setAttribute('aria-pressed', isSelected);
        filterButton.classList.toggle('is-active', isSelected);
      });
      renderProjects();
    });

    technologyFilters.appendChild(button);
  });
}

const projectCards = projects.map((project) => {
  const card = createProjectCard(project);
  projectGrid.appendChild(card);
  return { project, card };
});

function renderProjects() {
  const query = normalizeSearchText(projectSearch.value.trim());
  let visibleCount = 0;

  projectCards.forEach(({ project, card }) => {
    const tags = Array.isArray(project.tags) ? project.tags : [];
    const searchableText = [
      project.name,
      project.folder,
      project.description,
      ...tags,
    ].join(' ');
    const normalizedSearchableText = normalizeSearchText(searchableText);
    const matchesSearch = normalizedSearchableText.includes(query);
    const matchesTechnology =
      selectedTechnology === 'all' || tags.includes(selectedTechnology);
    const isVisible = matchesSearch && matchesTechnology;

    card.hidden = !isVisible;
    if (isVisible) {
      visibleCount += 1;
    }
  });

  projectCount.textContent = `${visibleCount} project${visibleCount === 1 ? '' : 's'} shown`;
  projectEmpty.hidden = visibleCount > 0;

  if (projects.length === 0) {
    projectEmpty.textContent =
      'No project folders have been detected yet. Add a project with an index.html file, then run node generate-project.js.';
  } else if (visibleCount === 0) {
    projectEmpty.textContent = 'No projects match your search or selected technology.';
  }
}

renderTechnologyFilters();
projectSearch.addEventListener('input', renderProjects);
renderProjects();
