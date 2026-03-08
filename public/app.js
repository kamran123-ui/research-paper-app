const API_URL = 'https://research-paper-app.onrender.com/api';
let authToken = localStorage.getItem('authToken');
let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Initialize app
window.onload = function() {
    if (authToken && currentUser) {
        showApp();
        loadPapers();
    } else {
        document.getElementById('authSection').style.display = 'flex';
    }

    // Event listeners
    document.getElementById('signInForm').addEventListener('submit', handleSignIn);
    document.getElementById('signUpForm').addEventListener('submit', handleSignUp);
    document.getElementById('addPaperForm').addEventListener('submit', handleAddPaper);
    document.getElementById('editPaperForm').addEventListener('submit', handleEditPaper);
};

// Auth Functions
function showSignIn() {
    document.getElementById('signInForm').style.display = 'flex';
    document.getElementById('signUpForm').style.display = 'none';
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.querySelectorAll('.tab-btn')[1].classList.remove('active');
}

function showSignUp() {
    document.getElementById('signInForm').style.display = 'none';
    document.getElementById('signUpForm').style.display = 'flex';
    document.querySelectorAll('.tab-btn')[0].classList.remove('active');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
}

async function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;

    try {
        const response = await fetch(`${API_URL}/signin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showApp();
            loadPapers();
        } else {
            document.getElementById('signInError').textContent = data.message;
        }
    } catch (error) {
        document.getElementById('signInError').textContent = 'Network error. Please try again.';
    }
}

async function handleSignUp(e) {
    e.preventDefault();
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const password = document.getElementById('signUpPassword').value;

    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();

        if (response.ok) {
            authToken = data.token;
            currentUser = data.user;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showApp();
            loadPapers();
        } else {
            document.getElementById('signUpError').textContent = data.message;
        }
    } catch (error) {
        document.getElementById('signUpError').textContent = 'Network error. Please try again.';
    }
}

function logout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    authToken = null;
    currentUser = null;
    document.getElementById('appSection').style.display = 'none';
    document.getElementById('authSection').style.display = 'flex';
}

function showApp() {
    document.getElementById('authSection').style.display = 'none';
    document.getElementById('appSection').style.display = 'block';
    document.getElementById('userName').textContent = currentUser.name;
}

// Navigation
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));

    if (section === 'library') {
        document.getElementById('librarySection').style.display = 'block';
        document.querySelectorAll('.nav-btn')[0].classList.add('active');
        loadPapers();
    } else if (section === 'add') {
        document.getElementById('addSection').style.display = 'block';
        document.querySelectorAll('.nav-btn')[1].classList.add('active');
    } else if (section === 'analytics') {
        document.getElementById('analyticsSection').style.display = 'block';
        document.querySelectorAll('.nav-btn')[2].classList.add('active');
        loadAnalytics();
    }
}

// Paper Functions
async function handleAddPaper(e) {
    e.preventDefault();

    const paperData = {
        title: document.getElementById('paperTitle').value,
        firstAuthor: document.getElementById('firstAuthor').value,
        researchDomain: document.getElementById('researchDomain').value,
        readingStage: document.getElementById('readingStage').value,
        citationCount: parseInt(document.getElementById('citationCount').value),
        impactScore: document.getElementById('impactScore').value
    };

    try {
        const response = await fetch(`${API_URL}/papers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(paperData)
        });

        if (response.ok) {
            document.getElementById('addPaperSuccess').textContent = 'Paper added successfully!';
            document.getElementById('addPaperForm').reset();
            setTimeout(() => {
                document.getElementById('addPaperSuccess').textContent = '';
                showSection('library');
            }, 1500);
        } else {
            const data = await response.json();
            document.getElementById('addPaperError').textContent = data.message;
        }
    } catch (error) {
        document.getElementById('addPaperError').textContent = 'Network error. Please try again.';
    }
}

async function loadPapers() {
    try {
        const response = await fetch(`${API_URL}/papers`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const papers = await response.json();
            displayPapers(papers);
        }
    } catch (error) {
        console.error('Error loading papers:', error);
    }
}

function displayPapers(papers) {
    const papersList = document.getElementById('papersList');

    if (papers.length === 0) {
        papersList.innerHTML = `
            <div class="empty-state">
                <h3>No papers found</h3>
                <p>Add your first research paper to get started!</p>
            </div>
        `;
        return;
    }

    papersList.innerHTML = papers.map(paper => `
        <div class="paper-card">
            <div class="paper-header">
                <div class="paper-title">${paper.title}</div>
                <div class="paper-actions">
                    <button class="btn-edit" onclick="openEditModal('${paper._id}')">Edit</button>
                    <button class="btn-danger" onclick="deletePaper('${paper._id}')">Delete</button>
                </div>
            </div>
            <div class="paper-details">
                <div class="paper-detail">
                    <span class="paper-detail-label">First Author</span>
                    <span class="paper-detail-value">${paper.firstAuthor}</span>
                </div>
                <div class="paper-detail">
                    <span class="paper-detail-label">Research Domain</span>
                    <span class="paper-detail-value">${paper.researchDomain}</span>
                </div>
                <div class="paper-detail">
                    <span class="paper-detail-label">Reading Stage</span>
                    <span class="paper-detail-value">${paper.readingStage}</span>
                </div>
                <div class="paper-detail">
                    <span class="paper-detail-label">Citations</span>
                    <span class="paper-detail-value">${paper.citationCount}</span>
                </div>
                <div class="paper-detail">
                    <span class="paper-detail-label">Impact Score</span>
                    <span class="paper-detail-value">
                        <span class="badge ${getImpactBadgeClass(paper.impactScore)}">${paper.impactScore}</span>
                    </span>
                </div>
                <div class="paper-detail">
                    <span class="paper-detail-label">Date Added</span>
                    <span class="paper-detail-value">${new Date(paper.dateAdded).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getImpactBadgeClass(impact) {
    switch(impact) {
        case 'High Impact': return 'badge-high';
        case 'Medium Impact': return 'badge-medium';
        case 'Low Impact': return 'badge-low';
        default: return 'badge-unknown';
    }
}

// Filters
async function applyFilters() {
    const readingStageSelect = document.getElementById('filterReadingStage');
    const domainSelect = document.getElementById('filterDomain');
    const impactSelect = document.getElementById('filterImpact');
    const dateSelect = document.getElementById('filterDate');

    const selectedReadingStages = Array.from(readingStageSelect.selectedOptions).map(opt => opt.value);
    const selectedDomains = Array.from(domainSelect.selectedOptions).map(opt => opt.value);
    const selectedImpacts = Array.from(impactSelect.selectedOptions).map(opt => opt.value);
    const selectedDate = dateSelect.value;

    let queryParams = new URLSearchParams();

    if (selectedReadingStages.length > 0) {
        queryParams.append('readingStage', selectedReadingStages.join(','));
    }
    if (selectedDomains.length > 0) {
        queryParams.append('researchDomain', selectedDomains.join(','));
    }
    if (selectedImpacts.length > 0) {
        queryParams.append('impactScore', selectedImpacts.join(','));
    }
    if (selectedDate) {
        queryParams.append('dateAdded', selectedDate);
    }

    try {
        const response = await fetch(`${API_URL}/papers?${queryParams}`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const papers = await response.json();
            displayPapers(papers);
        }
    } catch (error) {
        console.error('Error applying filters:', error);
    }
}

function clearFilters() {
    document.getElementById('filterReadingStage').selectedIndex = -1;
    document.getElementById('filterDomain').selectedIndex = -1;
    document.getElementById('filterImpact').selectedIndex = -1;
    document.getElementById('filterDate').selectedIndex = 0;
    loadPapers();
}

// Edit/Delete Functions
let currentEditingPaper = null;

async function openEditModal(paperId) {
    try {
        const response = await fetch(`${API_URL}/papers`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const papers = await response.json();
            const paper = papers.find(p => p._id === paperId);

            if (paper) {
                currentEditingPaper = paper;
                document.getElementById('editPaperId').value = paper._id;
                document.getElementById('editPaperTitle').value = paper.title;
                document.getElementById('editFirstAuthor').value = paper.firstAuthor;
                document.getElementById('editResearchDomain').value = paper.researchDomain;
                document.getElementById('editReadingStage').value = paper.readingStage;
                document.getElementById('editCitationCount').value = paper.citationCount;
                document.getElementById('editImpactScore').value = paper.impactScore;

                document.getElementById('editModal').style.display = 'block';
            }
        }
    } catch (error) {
        console.error('Error loading paper:', error);
    }
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    currentEditingPaper = null;
}

async function handleEditPaper(e) {
    e.preventDefault();

    const paperId = document.getElementById('editPaperId').value;
    const paperData = {
        title: document.getElementById('editPaperTitle').value,
        firstAuthor: document.getElementById('editFirstAuthor').value,
        researchDomain: document.getElementById('editResearchDomain').value,
        readingStage: document.getElementById('editReadingStage').value,
        citationCount: parseInt(document.getElementById('editCitationCount').value),
        impactScore: document.getElementById('editImpactScore').value
    };

    try {
        const response = await fetch(`${API_URL}/papers/${paperId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`
            },
            body: JSON.stringify(paperData)
        });

        if (response.ok) {
            closeEditModal();
            loadPapers();
        }
    } catch (error) {
        console.error('Error updating paper:', error);
    }
}

async function deletePaper(paperId) {
    if (!confirm('Are you sure you want to delete this paper?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/papers/${paperId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            loadPapers();
        }
    } catch (error) {
        console.error('Error deleting paper:', error);
    }
}

// Analytics
let funnelChart, scatterChart, stackedChart;

async function loadAnalytics() {
    try {
        const response = await fetch(`${API_URL}/analytics`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });

        if (response.ok) {
            const data = await response.json();
            displaySummaryStats(data.summary);
            displayFunnelChart(data.funnelData);
            displayScatterChart(data.scatterData);
            displayStackedChart(data.stackedData);
        }
    } catch (error) {
        console.error('Error loading analytics:', error);
    }
}

function displaySummaryStats(summary) {
    const statsContainer = document.getElementById('summaryStats');

    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-label">Total Papers</div>
            <div class="stat-value">${summary.totalPapers}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Fully Read</div>
            <div class="stat-value">${summary.fullyRead}</div>
        </div>
        <div class="stat-card">
            <div class="stat-label">Completion Rate</div>
            <div class="stat-value">${summary.completionRate}%</div>
        </div>
    `;

    // Add domain stats
    summary.domainStats.forEach(stat => {
        if (stat.count > 0) {
            statsContainer.innerHTML += `
                <div class="stat-card">
                    <div class="stat-label">${stat.domain}</div>
                    <div class="stat-value">${stat.count} papers</div>
                    <div class="stat-label">Avg Citations: ${stat.avgCitations}</div>
                </div>
            `;
        }
    });
}

function displayFunnelChart(data) {
    const ctx = document.getElementById('funnelChart').getContext('2d');

    if (funnelChart) {
        funnelChart.destroy();
    }

    funnelChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d.stage),
            datasets: [{
                label: 'Number of Papers',
                data: data.map(d => d.count),
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(102, 126, 234, 0.6)',
                    'rgba(118, 75, 162, 0.6)',
                    'rgba(102, 126, 234, 0.4)',
                    'rgba(118, 75, 162, 0.4)'
                ]
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true
                }
            }
        }
    });
}

function displayScatterChart(data) {
    const ctx = document.getElementById('scatterChart').getContext('2d');

    if (scatterChart) {
        scatterChart.destroy();
    }

    const colors = {
        'High Impact': 'rgba(40, 167, 69, 0.7)',
        'Medium Impact': 'rgba(255, 193, 7, 0.7)',
        'Low Impact': 'rgba(220, 53, 69, 0.7)',
        'Unknown': 'rgba(108, 117, 125, 0.7)'
    };

    const datasets = ['High Impact', 'Medium Impact', 'Low Impact', 'Unknown'].map(impact => ({
        label: impact,
        data: data.filter(d => d.impactScore === impact).map(d => ({
            x: d.citationCount,
            y: Math.random() * 10 // Jitter for visibility
        })),
        backgroundColor: colors[impact]
    }));

    scatterChart = new Chart(ctx, {
        type: 'scatter',
        data: { datasets },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Citation Count'
                    }
                },
                y: {
                    display: false
                }
            }
        }
    });
}

function displayStackedChart(data) {
    const ctx = document.getElementById('stackedChart').getContext('2d');

    if (stackedChart) {
        stackedChart.destroy();
    }

    const domains = ['Computer Science', 'Biology', 'Physics', 'Chemistry', 'Mathematics', 'Social Sciences'];
    const colors = [
        'rgba(102, 126, 234, 0.8)',
        'rgba(118, 75, 162, 0.8)',
        'rgba(255, 99, 132, 0.8)',
        'rgba(54, 162, 235, 0.8)',
        'rgba(255, 206, 86, 0.8)',
        'rgba(75, 192, 192, 0.8)'
    ];

    const datasets = domains.map((domain, index) => ({
        label: domain,
        data: data.map(d => d[domain] || 0),
        backgroundColor: colors[index]
    }));

    stackedChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(d => d.stage),
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                x: {
                    stacked: true
                },
                y: {
                    stacked: true,
                    beginAtZero: true
                }
            }
        }
    });
}
