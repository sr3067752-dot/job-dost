// Mock Job Data
const currentJobVersion = 2; // For cache invalidation logic if needed

const streamsData = {
    "Matric": [
        { value: "Science", label: "Science (Biology/Computer)" },
        { value: "Arts", label: "Arts / Humanities" }
    ],
    "Intermediate": [
        { value: "Pre-Medical", label: "FSc Pre-Medical" },
        { value: "Pre-Engineering", label: "FSc Pre-Engineering" },
        { value: "ICS", label: "ICS (Computer Science)" },
        { value: "FA", label: "FA (Arts/Humanities)" },
        { value: "ICom", label: "I.COM (Commerce)" }
    ],
    "Bachelors": [
        { value: "BS CS/IT", label: "Computer Science / IT" },
        { value: "BS Physics", label: "BS Physics" },
        { value: "BS Math", label: "BS Mathematics" },
        { value: "BS English", label: "BS English" },
        { value: "BBA", label: "BBA / Commerce" },
        { value: "MBBS/BDS", label: "MBBS / BDS" },
        { value: "BA", label: "BA (Arts)" }
    ],
    "Masters": [
        { value: "MS CS/IT", label: "MS Computer Science / IT" },
        { value: "MPhil Physics", label: "MPhil Physics" },
        { value: "MPhil Math", label: "MPhil Mathematics" },
        { value: "MBA", label: "MBA" },
        { value: "MA English", label: "MA English" }
    ]
};

const jobsData = [
    {
        id: 1,
        title: "Data Entry Operator",
        category: "Office",
        company: "Tech Solutions PK",
        city: "Karachi",
        salary: "PKR 35,000 - 45,000",
        educationRequirement: ["Matric", "Intermediate", "Bachelors", "Masters"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20Data%20Entry%20Operator"
    },
    {
        id: 2,
        title: "Front Desk Administrator",
        category: "Office",
        company: "Crescent Group",
        city: "Lahore",
        salary: "PKR 40,000 - 55,000",
        educationRequirement: ["Intermediate", "Bachelors", "Masters"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20Front%20Desk"
    },
    {
        id: 3,
        title: "Medical Representative",
        category: "Medical",
        company: "Pharma Care Health",
        city: "Islamabad",
        salary: "PKR 60,000 - 80,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["MBBS/BDS", "BS Physics"], // Loose examples
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20Medical%20Rep"
    },
    {
        id: 4,
        title: "Junior React Developer",
        category: "Tech",
        company: "Innovate Software",
        city: "Remote / Karachi",
        salary: "PKR 80,000 - 120,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS CS/IT", "MS CS/IT"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20React%20Dev"
    },
    {
        id: 5,
        title: "High School English Teacher",
        category: "Office",
        company: "Excellence Academy",
        city: "Multan",
        salary: "PKR 40,000 - 60,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS English", "MA English", "BA"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20English%20Teacher"
    },
    {
        id: 6,
        title: "Senior UI/UX Designer",
        category: "Tech",
        company: "Creative Studio PK",
        city: "Lahore",
        salary: "PKR 150,000 - 200,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS CS/IT", "BA", "FA"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20UI/UX"
    },
    {
        id: 7,
        title: "Financial Analyst",
        category: "Office",
        company: "Meezan Bank",
        city: "Karachi",
        salary: "PKR 90,000 - 130,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BBA", "MBA", "ICom"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20Financial%20Analyst"
    },
    {
        id: 8,
        title: "General Physician",
        category: "Medical",
        company: "Aga Khan Hospital",
        city: "Karachi",
        salary: "PKR 120,000 - 180,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["MBBS/BDS"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20General%20Physician"
    },
    {
        id: 9,
        title: "Research Assistant (Physics)",
        category: "Tech",
        company: "National Centre for Physics",
        city: "Islamabad",
        salary: "PKR 60,000 - 85,000",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS Physics", "MPhil Math", "MPhil Physics"],
        whatsappLink: "https://wa.me/923000000000?text=Hi,%20I%20want%20to%20apply%20for%20Research%20Assistant"
    }
];

const defenseJobsData = [
    {
        id: 'd1',
        title: "GD Pilot (General Duty)",
        branch: "PAF",
        branchClass: "paf",
        city: "All Pakistan",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Intermediate"],
        streamRequirement: ["Pre-Engineering", "ICS", "Pre-Medical"], // Though practically strict, illustrative
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PAF%20GD%20Pilot"
    },
    {
        id: 'd2',
        title: "Army Medical Cadet",
        branch: "Army",
        branchClass: "army",
        city: "CMH Rawalpindi/Lahore",
        salary: "Stipend + Commission",
        educationRequirement: ["Intermediate"],
        streamRequirement: ["Pre-Medical"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20AMC"
    },
    {
        id: 'd3',
        title: "Aeronautical Engineering Course",
        branch: "PAF",
        branchClass: "paf",
        city: "Risalpur",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Intermediate"],
        streamRequirement: ["Pre-Engineering"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PAF%20Aeronautical"
    },
    {
        id: 'd4',
        title: "PN Cadet",
        branch: "Navy",
        branchClass: "navy",
        city: "Naval Academy Karachi",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Intermediate"],
        streamRequirement: ["Pre-Engineering", "ICS"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PN%20Cadet"
    },
    {
        id: 'd5',
        title: "Education Branch (Mathematics)",
        branch: "PAF",
        branchClass: "paf",
        city: "All Pakistan",
        salary: "Direct Short Service Commission",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS Math", "MPhil Math"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PAF%20Math"
    },
    {
        id: 'd6',
        title: "Information Technology Branch",
        branch: "Army",
        branchClass: "army",
        city: "GHQ / Signals",
        salary: "Direct Short Service Commission",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BS CS/IT", "MS CS/IT"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20Army%20IT"
    },
    {
        id: 'd7',
        title: "Logistics Branch",
        branch: "PAF",
        branchClass: "paf",
        city: "All Pakistan",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BBA", "MBA", "BS CS/IT"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PAF%20Logistics"
    },
    {
        id: 'd8',
        title: "Supply Chain Branch",
        branch: "Navy",
        branchClass: "navy",
        city: "Karachi",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["BBA", "MBA"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20Navy%20Supply"
    },
    {
        id: 'd9',
        title: "Air Defence Course",
        branch: "PAF",
        branchClass: "paf",
        city: "All Pakistan",
        salary: "Commissioned Officer Rank",
        educationRequirement: ["Intermediate"],
        streamRequirement: ["Pre-Engineering", "ICS"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20PAF%20Air%20Defence"
    },
    {
        id: 'd10',
        title: "Army Medical Corps (Specialist)",
        branch: "Army",
        branchClass: "army",
        city: "All Pakistan",
        salary: "Direct Short Service Commission",
        educationRequirement: ["Bachelors", "Masters"],
        streamRequirement: ["MBBS/BDS"],
        whatsappLink: "https://wa.me/923000000000?text=Query%20about%20Army%20Medical%20Corps"
    }
];

const CONSTANT_IMAGES = {
    hero: 'assets/hero_banner_1772103751701.png',
    company: 'assets/company_logo_1772103866550.png',
    Tech: 'assets/tech_icon_1772103847931.png',
    Medical: 'assets/medical_icon_1772103797778.png',
    Office: 'assets/office_icon_1772103775740.png'
};

// DOM Elements
const userForm = document.getElementById('user-form');
const userEducationSelect = document.getElementById('userEducation');
const streamGroup = document.getElementById('streamGroup');
const userStreamSelect = document.getElementById('userStream');

const jobGrid = document.getElementById('job-grid');
const jobCount = document.getElementById('job-count');

const eligibilityChecker = document.getElementById('eligibility-checker');
const eligibilityResults = document.getElementById('eligibility-results');
const defenseFeedSection = document.getElementById('defense-feed-section');
const defenseJobGrid = document.getElementById('defense-job-grid');
const defenseJobCount = document.getElementById('defense-job-count');
const userNameInput = document.getElementById('userName');

// Handlers
userEducationSelect.addEventListener('change', function (e) {
    const selectedLevel = e.target.value;

    // Reset and populate streams
    userStreamSelect.innerHTML = '<option value="" disabled selected>Select Stream...</option>';

    if (selectedLevel && streamsData[selectedLevel]) {
        streamsData[selectedLevel].forEach(stream => {
            const opt = document.createElement('option');
            opt.value = stream.value;
            opt.textContent = stream.label;
            userStreamSelect.appendChild(opt);
        });
        streamGroup.style.display = 'block';
        userStreamSelect.required = true;
    } else {
        streamGroup.style.display = 'none';
        userStreamSelect.required = false;
    }
});

userForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = userNameInput.value;
    const education = userEducationSelect.value;
    const stream = userStreamSelect.value;

    if (!education || !stream) return;

    filterAndRenderAll(name, education, stream);
});

function filterAndRenderAll(name, education, stream) {
    // 1. Filter Civilian Jobs
    const filteredCivilian = jobsData.filter(job => {
        const eduMatch = job.educationRequirement.includes(education);
        const streamMatch = !job.streamRequirement || job.streamRequirement.includes(stream);
        return eduMatch && streamMatch;
    });
    renderCivilianJobs(filteredCivilian, name);

    // 2. Filter Defense Jobs
    const filteredDefense = defenseJobsData.filter(job => {
        const eduMatch = job.educationRequirement.includes(education);
        const streamMatch = job.streamRequirement.includes(stream);
        return eduMatch && streamMatch;
    });

    // 3. Process Eligibility
    renderEligibilityAndDefenseJobs(filteredDefense, name, education, stream);
}

function renderCivilianJobs(jobs, userName) {
    jobGrid.innerHTML = '';
    jobCount.textContent = `${jobs.length} Jobs`;

    if (jobs.length === 0) {
        jobGrid.innerHTML = `
            <div class="empty-state">
                <p title="کوئی نوکری نہیں ملی">Sorry ${userName}, no civilian jobs found for your selected stream currently.</p>
            </div>
        `;
        return;
    }

    jobs.forEach(job => {
        const iconPath = CONSTANT_IMAGES[job.category] || '';
        const companyLogo = CONSTANT_IMAGES.company;

        const card = createCardHTML(job, iconPath, companyLogo, false);
        jobGrid.appendChild(card);
    });
}

function renderEligibilityAndDefenseJobs(jobs, userName, education, stream) {
    eligibilityChecker.style.display = 'block';
    eligibilityResults.innerHTML = '';

    if (jobs.length > 0) {
        // Find unique branches
        const branches = [...new Set(jobs.map(j => j.branch))];
        eligibilityResults.innerHTML = `
            <div class="eligibility-alert eligible">
                Congratulations ${userName}! Based on your ${stream} background, you are eligible to apply for positions in: <strong>${branches.join(', ')}</strong>.
            </div>
        `;

        defenseFeedSection.style.display = 'block';
        defenseJobGrid.innerHTML = '';
        defenseJobCount.textContent = `${jobs.length} Jobs`;

        jobs.forEach(job => {
            // we don't need a specific icon for defense jobs here, or we can just use the branch as an icon
            const pafLogo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Pakistan_Air_Force_emblem.svg/100px-Pakistan_Air_Force_emblem.svg.png';
            const armyLogo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Pakistan_Army_Emblem.svg/100px-Pakistan_Army_Emblem.svg.png';
            const navyLogo = 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Pakistan_Navy_Emblem.svg/100px-Pakistan_Navy_Emblem.svg.png';

            let logo = CONSTANT_IMAGES.company;
            if (job.branch === 'PAF') logo = pafLogo;
            if (job.branch === 'Army') logo = armyLogo;
            if (job.branch === 'Navy') logo = navyLogo;

            const card = createCardHTML(job, null, logo, true);
            defenseJobGrid.appendChild(card);
        });

    } else {
        eligibilityResults.innerHTML = `
            <div class="eligibility-alert not-eligible">
                Dear ${userName}, based on the provided ${stream} qualification, there are currently no specialized Armed Forces commissions matching your profile in our portal. Please check civilian jobs below.
            </div>
        `;
        defenseFeedSection.style.display = 'none';
    }
}

function createCardHTML(job, iconPath, companyLogo, isDefense) {
    const card = document.createElement('div');
    card.className = `job-card ${isDefense ? 'defense-card ' + job.branchClass : ''}`;

    let upperRightIcon = '';
    if (isDefense) {
        upperRightIcon = `<span class="branch-badge ${job.branchClass}">${job.branch}</span>`;
    } else if (iconPath) {
        upperRightIcon = `<img src="${iconPath}" alt="${job.category}" class="category-icon" title="${job.category} Category" onerror="this.style.display='none'">`;
    }

    card.innerHTML = `
        <div class="job-header">
            <img src="${companyLogo}" alt="Company Logo" class="company-logo" onerror="this.src='https://via.placeholder.com/50?text=Logo'">
            <div class="job-title-area">
                <h3 class="job-title" title="نوکری کا عنوان">${job.title}</h3>
                <p class="company-name" title="کمپنی کا نام">${isDefense ? 'Pakistan Armed Forces' : job.company}</p>
            </div>
            ${upperRightIcon}
        </div>
        
        <div class="job-details">
            <div class="detail-item" title="شہر">
                <span class="detail-icon">📍</span>
                <span>${job.city}</span>
            </div>
            <div class="detail-item salary" title="تنخواہ/مراعات">
                <span class="detail-icon">💰</span>
                <span>${job.salary}</span>
            </div>
            <div class="detail-item" title="تعلیمی قابلیت">
                <span class="detail-icon">🎓</span>
                <span>Req: ${job.streamRequirement ? job.streamRequirement.join(' or ') : job.educationRequirement[0]}</span>
            </div>
        </div>
        
        <a href="${job.whatsappLink}" target="_blank" class="whatsapp-btn" title="معلومات کے لیے رابطہ کریں" style="${isDefense ? 'background-color:#2c3e50;' : ''}">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm.029 18.88c-1.161 0-2.305-.292-3.318-.844l-3.677.964.984-3.595c-.607-1.052-.927-2.246-.926-3.468.001-5.824 4.74-10.563 10.564-10.563 5.826 0 10.564 4.738 10.564 10.563 0 5.827-4.738 10.565-10.564 10.565z"/>
            </svg>
            ${isDefense ? 'Contact for Info' : 'WhatsApp Apply'}
        </a>
    `;
    return card;
}
