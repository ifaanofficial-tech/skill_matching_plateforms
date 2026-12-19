/* ============================================
   Mangaluru Workers Hub - Main JavaScript
   ============================================ */

// ============ Categories Data ============
function getCategories() {
    return [
        {
            id: 'coconut-tree-climber',
            name: 'Coconut Tree Climber',
            icon: '🌴',
            description: 'Professional coconut tree climbing and harvesting services'
        },
        {
            id: 'painter',
            name: 'Painter',
            icon: '🎨',
            description: 'House, building, and decorative painting services'
        },
        {
            id: 'home-cleaner',
            name: 'Home Cleaner',
            icon: '🧹',
            description: 'Residential and office cleaning services'
        },
        {
            id: 'cook',
            name: 'Cook / Chef',
            icon: '👨‍🍳',
            description: 'Professional cooking for homes, events, and parties'
        },
        {
            id: 'salesman',
            name: 'Salesman',
            icon: '🛒',
            description: 'Sales representatives for shops and businesses'
        },
        {
            id: 'plumber',
            name: 'Plumber',
            icon: '🔧',
            description: 'Plumbing repair, installation, and maintenance'
        },
        {
            id: 'electrician',
            name: 'Electrician',
            icon: '⚡',
            description: 'Electrical wiring, repair, and installation'
        },
        {
            id: 'carpenter',
            name: 'Carpenter',
            icon: '🪚',
            description: 'Furniture making, repair, and woodwork'
        },
        {
            id: 'gardener',
            name: 'Gardener',
            icon: '🌿',
            description: 'Garden maintenance, landscaping, and plant care'
        },
        {
            id: 'driver',
            name: 'Driver',
            icon: '🚗',
            description: 'Personal, commercial, and delivery driving services'
        },
        {
            id: 'mason',
            name: 'Mason / Construction',
            icon: '🧱',
            description: 'Masonry, construction, and building work'
        },
        {
            id: 'tailor',
            name: 'Tailor',
            icon: '🧵',
            description: 'Clothing stitching, alterations, and tailoring'
        },
        {
            id: 'ac-technician',
            name: 'AC Technician',
            icon: '❄️',
            description: 'AC installation, repair, and servicing'
        },
        {
            id: 'washing-ironing',
            name: 'Washing & Ironing',
            icon: '👔',
            description: 'Clothes washing, dry cleaning, and ironing services'
        },
        {
            id: 'security-guard',
            name: 'Security Guard',
            icon: '💂',
            description: 'Building, event, and premises security services'
        },
        {
            id: 'delivery-person',
            name: 'Delivery Person',
            icon: '📦',
            description: 'Local delivery and courier services'
        },
        {
            id: 'tutor',
            name: 'Home Tutor',
            icon: '📚',
            description: 'Home tutoring for school and college subjects'
        },
        {
            id: 'babysitter',
            name: 'Babysitter / Nanny',
            icon: '👶',
            description: 'Childcare and babysitting services'
        },
        {
            id: 'elder-care',
            name: 'Elder Care',
            icon: '🧓',
            description: 'Elderly care, companionship, and assistance'
        },
        {
            id: 'pest-control',
            name: 'Pest Control',
            icon: '🐜',
            description: 'Pest control and fumigation services'
        },
        {
            id: 'mechanic',
            name: 'Mechanic',
            icon: '🔩',
            description: 'Vehicle and machinery repair services'
        },
        {
            id: 'welder',
            name: 'Welder',
            icon: '🔥',
            description: 'Welding, fabrication, and metalwork'
        },
        {
            id: 'event-helper',
            name: 'Event Helper',
            icon: '🎪',
            description: 'Event setup, catering assistance, and decoration'
        },
        {
            id: 'other',
            name: 'Other Services',
            icon: '🛠️',
            description: 'Various other local services and skilled work'
        }
    ];
}

// ============ Sample Workers Data ============
const SAMPLE_DATA_VERSION = '2';

function getSampleWorkers() {
    return [
        // Coconut Tree Climbers
        { id: '1', name: 'Ramesh Poojary', phone: '9876543210', category: 'coconut-tree-climber', location: 'Kadri', rate: '400', description: 'Experienced coconut tree climber with 15 years of experience. Expert in coconut harvesting, palm tree maintenance, and coconut palm cleaning. Available across Mangaluru city.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '2', name: 'Suresh Shetty', phone: '9876543211', category: 'coconut-tree-climber', location: 'Surathkal', rate: '450', description: 'Professional tree climber. Can climb any type of coconut or arecanut tree. Also provides tree trimming services.', photo: '', createdAt: '2026-11-02T10:00:00Z' },
        { id: '3', name: 'Dinesh Gowda', phone: '9876543212', category: 'coconut-tree-climber', location: 'Bantwal', rate: '350', description: 'Experienced in coconut harvesting and tree maintenance. Serving Bantwal and surrounding areas for 10+ years.', photo: '', createdAt: '2026-11-03T10:00:00Z' },

        // Painters
        { id: '4', name: 'Ashok Kumar', phone: '9876543213', category: 'painter', location: 'Bejai', rate: '600', description: 'Professional house painter with expertise in interior and exterior painting. Asian Paints certified. Free color consultation.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '5', name: 'Mohammed Ismail', phone: '9876543214', category: 'painter', location: 'Kankanady', rate: '550', description: 'Skilled painter for homes, offices, and shops. Texture painting, wall design, and waterproofing specialist.', photo: '', createdAt: '2026-11-02T10:00:00Z' },
        { id: '6', name: 'Ganesh Nayak', phone: '9876543215', category: 'painter', location: 'Mangaluru City', rate: '500', description: 'All types of painting work including POP, texture, and decorative painting. 12 years experience.', photo: '', createdAt: '2026-11-03T10:00:00Z' },

        // Home Cleaners
        { id: '7', name: 'Laxmi Devi', phone: '9876543216', category: 'home-cleaner', location: 'Falnir', rate: '400', description: 'Expert home cleaning services. Deep cleaning, regular maintenance, kitchen cleaning, and bathroom sanitization.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '8', name: 'Pushpa Shetty', phone: '9876543217', category: 'home-cleaner', location: 'Hampankatta', rate: '350', description: 'Reliable home cleaner. Available for daily, weekly, and monthly cleaning. Office cleaning also available.', photo: '', createdAt: '2026-11-02T10:00:00Z' },

        // Cooks
        { id: '9', name: 'Sumitra Rao', phone: '9876543218', category: 'cook', location: 'Kadri', rate: '700', description: 'Professional cook specializing in Mangalorean cuisine. Expertise in Bunt, GSB, and Muslim style cooking. Available for events and daily cooking.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '10', name: 'Fatima Begum', phone: '9876543219', category: 'cook', location: 'Bunder', rate: '600', description: 'Expert in Mangalorean Muslim cuisine, biriyani, and party orders. 20+ years experience. Catering for events up to 500 people.', photo: '', createdAt: '2026-11-02T10:00:00Z' },
        { id: '11', name: 'Vidya Prabhu', phone: '9876543220', category: 'cook', location: 'Bejai', rate: '500', description: 'Home cook for daily meals. North Indian, South Indian, and Continental cooking. Vegetarian specialist.', photo: '', createdAt: '2026-11-03T10:00:00Z' },

        // Salesman
        { id: '12', name: 'Naveen D\'Souza', phone: '9876543221', category: 'salesman', location: 'Hampankatta', rate: '500', description: 'Experienced salesman with 8 years in retail. Good communication in Tulu, Kannada, and English. Ready for shop or field sales.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '24', name: 'Rohan Salian', phone: '9876543233', category: 'salesman', location: 'Mallikatte', rate: '550', description: 'Retail and FMCG field sales specialist. Fluent in Tulu, Kannada, Konkani, and Hindi. Available for textiles, electronics, and showroom sales.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Plumbers
        { id: '13', name: 'Raju Hegde', phone: '9876543222', category: 'plumber', location: 'Kankanady', rate: '500', description: 'Licensed plumber for all types of plumbing work. Pipeline repair, bathroom fitting, water tank installation, and leakage repair.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '14', name: 'Harish Acharya', phone: '9876543223', category: 'plumber', location: 'Mangaluru City', rate: '550', description: 'Expert plumber with modern tools. Specializing in concealed plumbing, overhead tank repair, and water purifier installation.', photo: '', createdAt: '2026-11-02T10:00:00Z' },

        // Electricians
        { id: '15', name: 'Prasad Shenoy', phone: '9876543224', category: 'electrician', location: 'Bejai', rate: '500', description: 'Certified electrician for home and office. Wiring, switches, fan installation, MCB repair, inverter setup, and CCTV installation.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '16', name: 'Abdul Rahman', phone: '9876543225', category: 'electrician', location: 'Pumpwell', rate: '450', description: 'Experienced electrician. All electrical repairs, new wiring, appliance repair, and generator maintenance.', photo: '', createdAt: '2026-11-02T10:00:00Z' },

        // Carpenters
        { id: '17', name: 'Krishna Bhat', phone: '9876543226', category: 'carpenter', location: 'Kadri', rate: '700', description: 'Master carpenter. Custom furniture, modular kitchen, wardrobe, door & window work. Using premium quality wood and plywood.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '25', name: 'Yogish Acharya', phone: '9876543234', category: 'carpenter', location: 'Urwa', rate: '650', description: 'Skilled woodworker for cupboard repairs, bed making, door hinges, and wooden polishing. Neat finish and timely completion.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Gardeners
        { id: '18', name: 'Manjunath Shetty', phone: '9876543227', category: 'gardener', location: 'Derebail', rate: '400', description: 'Professional gardener for home gardens, lawns, and landscaping. Regular maintenance, plant care, and garden design.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '26', name: 'Basavaraj Naik', phone: '9876543235', category: 'gardener', location: 'Bondel', rate: '450', description: 'Experienced in lawn mowing, hedge trimming, kitchen garden setup, and organic fertilizing for homes and apartments.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Drivers
        { id: '19', name: 'Anand Kumar', phone: '9876543228', category: 'driver', location: 'Mangaluru City', rate: '600', description: 'Professional driver with heavy and light vehicle license. Available for personal, office, or outstation trips. 10+ years clean driving record.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '27', name: 'Imran Khan', phone: '9876543236', category: 'driver', location: 'Attavar', rate: '650', description: 'Experienced automatic & manual car driver. Available for daily office commute, airport drops, and family outstation trips across Karnataka.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Mason / Construction
        { id: '22', name: 'Shivananda Poojary', phone: '9876543231', category: 'mason', location: 'Bantwal', rate: '800', description: 'Expert mason for construction, renovation, tiling, plastering, and waterproofing. Team of 5 workers available.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '28', name: 'Devdas Alva', phone: '9876543237', category: 'mason', location: 'Kavoor', rate: '750', description: 'Specialist in compound wall construction, granite & vitrified tile laying, bathroom remodeling, and roof leak waterproofing.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Tailor
        { id: '29', name: 'Shobha Bangera', phone: '9876543238', category: 'tailor', location: 'Hampankatta', rate: '450', description: 'Ladies & kids tailoring specialist. Blouse stitching, salwar suits, saree falls/pico, and quick dress alterations.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '30', name: 'Rafiq Ahmed', phone: '9876543239', category: 'tailor', location: 'Bunder', rate: '500', description: 'Gents & uniform tailor with 18 years experience. Custom shirts, trousers, school uniforms, and curtain stitching.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // AC Technician
        { id: '20', name: 'Vishal Poojary', phone: '9876543229', category: 'ac-technician', location: 'Kankanady', rate: '500', description: 'AC installation, gas refilling, servicing, and repair. All brands - Split AC, Window AC, Cassette AC. Same day service available.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '31', name: 'Nithin Fernandes', phone: '9876543240', category: 'ac-technician', location: 'Falnir', rate: '550', description: 'Jet pump AC deep cleaning, PCB repair, copper piping, and refrigerator servicing across Mangaluru.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Washing & Ironing
        { id: '32', name: 'Geetha Madiwal', phone: '9876543241', category: 'washing-ironing', location: 'Bejai', rate: '350', description: 'Doorstep clothes washing, starching, and steam ironing service. Monthly packages available for families and PG residents.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '33', name: 'Vittal Shettigar', phone: '9876543242', category: 'washing-ironing', location: 'Kadri', rate: '400', description: 'Express laundry and steam press for sarees, suits, and daily wear. Same-day pickup and delivery within city limits.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Security Guard
        { id: '34', name: 'Mahesh Naik', phone: '9876543243', category: 'security-guard', location: 'Pumpwell', rate: '600', description: 'Trained day/night security guard for apartments, shops, and construction sites. Ex-NCC with 9 years guarding experience.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '35', name: 'Sudhakar Rai', phone: '9876543244', category: 'security-guard', location: 'Surathkal', rate: '550', description: 'Dependable watchman and event security staff. Available for night shifts, gated communities, and commercial buildings.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Delivery Person
        { id: '36', name: 'Karthik Poojary', phone: '9876543245', category: 'delivery-person', location: 'Kankanady', rate: '450', description: 'Owns two-wheeler with valid license. Fast local delivery for groceries, tiffin boxes, medical parcels, and shop orders.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '37', name: 'Salman Shareef', phone: '9876543246', category: 'delivery-person', location: 'Ullal', rate: '500', description: 'Full-day courier and parcel delivery across Mangaluru, Ullal, and Surathkal. Familiar with all city routes and landmarks.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Home Tutor
        { id: '21', name: 'Priya Kamath', phone: '9876543230', category: 'tutor', location: 'Kadri', rate: '500', description: 'B.Ed qualified home tutor for classes 1-10. Subjects: Maths, Science, English. CBSE and State syllabus. 7 years experience.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '38', name: 'Deepak Pai', phone: '9876543247', category: 'tutor', location: 'Mallikatte', rate: '600', description: 'M.Sc graduate offering home tuition for High School & PUC Physics, Chemistry, and Mathematics. Concept-focused exam prep.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Babysitter / Nanny
        { id: '39', name: 'Jyothi D\'Mello', phone: '9876543248', category: 'babysitter', location: 'Valencia', rate: '500', description: 'Caring and experienced nanny for infants and toddlers. Meal prep, playtime, and school pickup assistance for working parents.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '40', name: 'Kavitha Shetty', phone: '9876543249', category: 'babysitter', location: 'Bejai', rate: '450', description: 'Patient and trustworthy babysitter available for daytime childcare (8 AM - 6 PM). First-aid aware with local references.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Elder Care
        { id: '41', name: 'Shanthi Pinto', phone: '9876543250', category: 'elder-care', location: 'Falnir', rate: '600', description: 'Compassionate caregiver for senior citizens. Medication reminders, mobility support, meal assistance, and companionship.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '42', name: 'Raghavendra Rao', phone: '9876543251', category: 'elder-care', location: 'Urwa', rate: '650', description: 'Trained male caretaker for elderly and bedridden patients. Day/night shifts available for home or hospital attendance.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Pest Control
        { id: '43', name: 'Umesh Kulal', phone: '9876543252', category: 'pest-control', location: 'Padil', rate: '600', description: 'Safe herbal & gel pest control for cockroaches, termites, ants, and mosquitoes. Child & pet friendly home treatments.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '44', name: 'Praveen Alva', phone: '9876543253', category: 'pest-control', location: 'Derebail', rate: '700', description: 'Pre-construction and post-construction anti-termite treatment, rodent control, and bedbug fumigation with warranty.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Mechanic
        { id: '23', name: 'Sachin Shetty', phone: '9876543232', category: 'mechanic', location: 'Pumpwell', rate: '500', description: 'Bike and car mechanic. Engine repair, oil change, brake service, and general maintenance. All brands serviced.', photo: '', createdAt: '2026-11-01T10:00:00Z' },
        { id: '45', name: 'Javed Ali', phone: '9876543254', category: 'mechanic', location: 'Morgan\'s Gate', rate: '550', description: 'On-spot breakdown mechanic for two-wheelers and cars. Battery jump-start, puncture repair, clutch, and general servicing.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Welder
        { id: '46', name: 'Nagesh Acharya', phone: '9876543255', category: 'welder', location: 'Baikampady', rate: '700', description: 'Arc & MIG welder for gates, window grills, roofing trusses, staircases, and rolling shutter repairs.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '47', name: 'Irfan Sheikh', phone: '9876543256', category: 'welder', location: 'Padil', rate: '650', description: 'Custom steel and MS fabrication, balcony railings, shed roofing, and mobile welding work at your doorstep.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Event Helper
        { id: '48', name: 'Santosh Shetty', phone: '9876543257', category: 'event-helper', location: 'Hampankatta', rate: '500', description: 'Reliable helper for weddings, housewarmings, and birthday functions. Pandal setup, chair arrangement, and serving support.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '49', name: 'Vignesh Kini', phone: '9876543258', category: 'event-helper', location: 'Kadri', rate: '550', description: 'Flower decoration, stage lighting setup, sound assistance, and event cleanup crew for functions across Dakshina Kannada.', photo: '', createdAt: '2026-11-04T10:00:00Z' },

        // Other Services
        { id: '50', name: 'Prashanth Mendon', phone: '9876543259', category: 'other', location: 'Urwa', rate: '500', description: 'Multi-purpose handyman for house shifting, furniture assembly, water tank cleaning, curtain rod fitting, and odd jobs.', photo: '', createdAt: '2026-11-04T10:00:00Z' },
        { id: '51', name: 'Lokesha Gowda', phone: '9876543260', category: 'other', location: 'Kavoor', rate: '450', description: 'General local helper for packing/moving, solar water heater cleaning, well cleaning assistance, and heavy item lifting.', photo: '', createdAt: '2026-11-04T10:00:00Z' }
    ];
}

function initSampleData() {
    const sampleWorkers = getSampleWorkers();
    const isInitialized = localStorage.getItem('dataInitialized');
    const currentVersion = localStorage.getItem('sampleDataVersion');

    if (!isInitialized) {
        const sampleJobs = [
            {
                id: 'j1',
                title: 'Need a Painter for 3BHK Apartment',
                category: 'painter',
                description: 'Looking for an experienced painter to paint our 3BHK apartment in Kadri. Interior painting with Asian Paints premium emulsion. Need to complete within 1 week.',
                location: 'Kadri, Mangaluru',
                budget: '15000-20000',
                contactName: 'Sunil Shetty',
                contactPhone: '9876500001',
                urgency: 'normal',
                createdAt: '2026-11-20T08:00:00Z',
                status: 'open'
            },
            {
                id: 'j2',
                title: 'Coconut Tree Harvesting - 25 Trees',
                category: 'coconut-tree-climber',
                description: 'Need an experienced coconut tree climber to harvest coconuts from 25 trees in our property at Bantwal. Regular monthly service preferred.',
                location: 'Bantwal, DK',
                budget: '500/tree',
                contactName: 'Raghu Poojary',
                contactPhone: '9876500002',
                urgency: 'flexible',
                createdAt: '2026-11-21T10:00:00Z',
                status: 'open'
            },
            {
                id: 'j3',
                title: 'Urgent - Plumber Needed for Water Leakage',
                category: 'plumber',
                description: 'Water leakage in bathroom pipeline. Need an experienced plumber urgently to fix the issue. Apartment on 3rd floor.',
                location: 'Falnir, Mangaluru',
                budget: '500-1000',
                contactName: 'Deepa Nayak',
                contactPhone: '9876500003',
                urgency: 'urgent',
                createdAt: '2026-11-23T14:00:00Z',
                status: 'open'
            },
            {
                id: 'j4',
                title: 'Cook Needed for Wedding Reception (500 guests)',
                category: 'cook',
                description: 'Looking for an experienced cook team for wedding reception at Mangaluru. Menu: Mangalorean style non-veg. Need cook with experience in large scale catering.',
                location: 'Mangaluru City',
                budget: '25000-35000',
                contactName: 'Hussain Bolar',
                contactPhone: '9876500004',
                urgency: 'normal',
                createdAt: '2026-11-22T09:00:00Z',
                status: 'open'
            },
            {
                id: 'j5',
                title: 'Daily Home Cleaner Required',
                category: 'home-cleaner',
                description: 'Need a reliable home cleaner for daily cleaning (morning 7-9 AM). 2BHK apartment. Cleaning, mopping, utensils, and clothes washing.',
                location: 'Bejai, Mangaluru',
                budget: '5000/month',
                contactName: 'Rashmi Kamath',
                contactPhone: '9876500005',
                urgency: 'urgent',
                createdAt: '2026-11-23T16:00:00Z',
                status: 'open'
            }
        ];

        localStorage.setItem('workers', JSON.stringify(sampleWorkers));
        localStorage.setItem('jobs', JSON.stringify(sampleJobs));
        localStorage.setItem('dataInitialized', 'true');
        localStorage.setItem('sampleDataVersion', SAMPLE_DATA_VERSION);
        return;
    }

    // Upgrade existing localStorage without overwriting user-added workers
    if (currentVersion !== SAMPLE_DATA_VERSION) {
        const existingWorkers = JSON.parse(localStorage.getItem('workers') || '[]');
        const existingIds = new Set(existingWorkers.map(w => w.id));
        const missingWorkers = sampleWorkers.filter(w => !existingIds.has(w.id));
        if (missingWorkers.length > 0) {
            localStorage.setItem('workers', JSON.stringify([...existingWorkers, ...missingWorkers]));
        }
        localStorage.setItem('sampleDataVersion', SAMPLE_DATA_VERSION);
    }
}

// Initialize sample data on first load
initSampleData();

// ============ Helper Functions ============
function getWorkersByCategory(categoryId) {
    const workers = JSON.parse(localStorage.getItem('workers') || '[]');
    return workers.filter(w => w.category === categoryId);
}

function getTimeAgo(dateString) {
    const now = new Date();
    const past = new Date(dateString);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return past.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ============ Toast Notification ============
function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============ Mobile Menu ============
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobileMenu');
    const btn = document.querySelector('.mobile-menu-btn');
    if (menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove('active');
    }
});
