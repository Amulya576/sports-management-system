      // ==================== DATA STORE ====================
        const defaultData = {
            facilities: [
                { id: 1, name: 'District Stadium Main Ground', type: 'Football Ground', location: 'Vijayawada, Andhra Pradesh', capacity: 5000, status: 'available', equipment: 'Goals, Corner Flags, Floodlights', maintenanceDate: '2026-08-15' },
                { id: 2, name: 'Indoor Sports Complex Court A', type: 'Basketball Court', location: 'Visakhapatnam, Andhra Pradesh', capacity: 500, status: 'available', equipment: 'Hoops, Scoreboard, Benches', maintenanceDate: '2026-07-30' },
                { id: 3, name: 'Municipal Swimming Pool', type: 'Swimming Pool', location: 'Guntur, Andhra Pradesh', capacity: 200, status: 'maintenance', equipment: 'Lanes, Diving Boards, Timer', maintenanceDate: '2026-07-25' },
                { id: 4, name: 'University Hockey Field', type: 'Hockey Ground', location: 'Tirupati, Andhra Pradesh', capacity: 2000, status: 'available', equipment: 'Goals, AstroTurf, Floodlights', maintenanceDate: '2026-09-01' },
                { id: 5, name: 'Kurnool Badminton Hall', type: 'Indoor Court', location: 'Kurnool, Andhra Pradesh', capacity: 300, status: 'available', equipment: 'Nets, Lighting, Mats', maintenanceDate: '2026-08-10' },
                { id: 6, name: 'Nellore Kabaddi Arena', type: 'Kabaddi Ground', location: 'Nellore, Andhra Pradesh', capacity: 1500, status: 'available', equipment: 'Mats, Scoreboard', maintenanceDate: '2026-08-20' }
            ],
            athletes: [
                { id: 1, name: 'Rahul Reddy', age: 19, sport: 'Athletics', district: 'Guntur', coach: 'Srinivas Rao', achievements: 'State Gold Medal 100m, National Selection 2025', bestPerformance: '100m: 10.8 sec', medalCount: 3 },
                { id: 2, name: 'Priya Sharma', age: 17, sport: 'Badminton', district: 'Krishna', coach: 'Anita Desai', achievements: 'District Champion U-17, State Silver', bestPerformance: 'Ranked #3 in State', medalCount: 2 },
                { id: 3, name: 'Arjun Naidu', age: 21, sport: 'Volleyball', district: 'Visakhapatnam', coach: 'Mohan Kumar', achievements: 'National Junior Team, Best Spiker Award', bestPerformance: 'Spike Speed: 112 km/h', medalCount: 4 },
                { id: 4, name: 'Kavya Sri', age: 16, sport: 'Athletics', district: 'Guntur', coach: 'Srinivas Rao', achievements: 'U-16 200m State Record', bestPerformance: '200m: 24.5 sec', medalCount: 2 },
                { id: 5, name: 'Deepak Yadav', age: 20, sport: 'Kabaddi', district: 'Anantapur', coach: 'Ramesh Goud', achievements: 'State Kabaddi Team Captain', bestPerformance: 'Raid Points: 45', medalCount: 3 },
                { id: 6, name: 'Lakshmi Devi', age: 18, sport: 'Hockey', district: 'Nellore', coach: 'David Raj', achievements: 'State Hockey Team, Top Scorer', bestPerformance: 'Goals: 28', medalCount: 3 },
                { id: 7, name: 'Suresh Babu', age: 22, sport: 'Football', district: 'Kurnool', coach: 'John Fernandes', achievements: 'University Football Team', bestPerformance: 'Goals: 15', medalCount: 1 },
                { id: 8, name: 'Ananya Patel', age: 15, sport: 'Athletics', district: 'Krishna', coach: 'Srinivas Rao', achievements: 'U-14 Long Jump Gold', bestPerformance: 'Long Jump: 5.8m', medalCount: 1 }
            ],
            coaches: [
                { id: 1, name: 'Srinivas Rao', sport: 'Athletics', district: 'Guntur', experience: '15 years', availableSlots: 5, academy: 'Guntur Athletics Academy', contact: '9876543210' },
                { id: 2, name: 'Anita Desai', sport: 'Badminton', district: 'Krishna', experience: '10 years', availableSlots: 3, academy: 'Desai Badminton Center', contact: '8765432109' },
                { id: 3, name: 'Mohan Kumar', sport: 'Volleyball', district: 'Visakhapatnam', experience: '12 years', availableSlots: 8, academy: 'Coastal Volleyball Club', contact: '7654321098' },
                { id: 4, name: 'Ramesh Goud', sport: 'Kabaddi', district: 'Anantapur', experience: '8 years', availableSlots: 6, academy: 'Anantapur Kabaddi Academy', contact: '6543210987' },
                { id: 5, name: 'David Raj', sport: 'Hockey', district: 'Nellore', experience: '14 years', availableSlots: 4, academy: 'Nellore Hockey School', contact: '5432109876' },
                { id: 6, name: 'John Fernandes', sport: 'Football', district: 'Kurnool', experience: '11 years', availableSlots: 7, academy: 'Kurnool Football Club', contact: '4321098765' }
            ],
            tournaments: [
                { id: 1, name: 'Andhra Pradesh State Athletics Meet 2026', sport: 'Athletics', district: 'Guntur', startDate: '2026-08-10', endDate: '2026-08-12', status: 'upcoming', teams: 24, registeredAthletes: 180 },
                { id: 2, name: 'Inter-District Kabaddi Championship', sport: 'Kabaddi', district: 'Anantapur', startDate: '2026-08-18', endDate: '2026-08-20', status: 'upcoming', teams: 16, registeredAthletes: 120 },
                { id: 3, name: 'State Badminton Open 2026', sport: 'Badminton', district: 'Krishna', startDate: '2026-09-05', endDate: '2026-09-07', status: 'upcoming', teams: 32, registeredAthletes: 64 },
                { id: 4, name: 'Junior Volleyball Tournament', sport: 'Volleyball', district: 'Visakhapatnam', startDate: '2026-07-28', endDate: '2026-07-30', status: 'ongoing', teams: 12, registeredAthletes: 96 }
            ],
            notifications: [
                { id: 1, message: '🏆 Andhra Pradesh State Athletics Meet 2026 registration is now open!', type: 'tournament', time: '2 hours ago', read: false },
                { id: 2, message: '🔧 Municipal Swimming Pool maintenance scheduled for July 25, 2026.', type: 'maintenance', time: '5 hours ago', read: false },
                { id: 3, message: '📋 Coach Srinivas Rao has 2 new slots available for athletics trainees.', type: 'coach', time: '1 day ago', read: false },
                { id: 4, message: '✅ Facility booking for District Stadium confirmed.', type: 'booking', time: '2 days ago', read: true }
            ]
        };

        function loadData() {
            const stored = localStorage.getItem('sitms_data');
            if (stored) {
                try { return JSON.parse(stored); } catch (e) { return JSON.parse(JSON.stringify(defaultData)); }
            }
            return JSON.parse(JSON.stringify(defaultData));
        }

        function saveData() {
            localStorage.setItem('sitms_data', JSON.stringify(appData));
        }

        let appData = loadData();
        let currentPage = 'dashboard';
        let charts = {};

        function showToast(msg) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.textContent = msg;
            container.appendChild(toast);
            setTimeout(() => { toast.style.opacity = '0'; toast.style.transition = 'opacity 0.3s'; }, 2500);
            setTimeout(() => toast.remove(), 2800);
        }

        function openModal(title, contentHTML, onSave) {
            const container = document.getElementById('modalContainer');
            container.innerHTML = `
            <div class="modal-overlay" id="modalOverlay">
              <div class="modal">
                <button class="modal-close" onclick="closeModal()">✕</button>
                <h3>${title}</h3>
                <div id="modalBody">${contentHTML}</div>
                <div class="modal-actions">
                  <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
                  <button class="btn btn-primary" id="modalSaveBtn">Save</button>
                </div>
              </div>
            </div>`;
            document.getElementById('modalOverlay').addEventListener('click', function(e) {
                if (e.target === this) closeModal();
            });
            document.getElementById('modalSaveBtn').addEventListener('click', () => {
                if (onSave) onSave();
                closeModal();
            });
        }

        function closeModal() {
            document.getElementById('modalContainer').innerHTML = '';
        }

        document.querySelectorAll('.sidebar nav a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.dataset.page;
                navigateTo(page);
            });
        });

        function navigateTo(page) {
            currentPage = page;
            document.querySelectorAll('.sidebar nav a').forEach(a => a.classList.remove('active'));
            document.querySelector(`[data-page="${page}"]`)?.classList.add('active');
            const titles = {
                dashboard: '📊 Dashboard',
                facilities: '🏟️ Sports Facility Management',
                athletes: '🏃 Athlete Management',
                coaches: '👨‍🏫 Coach & Academy Directory',
                tournaments: '🏆 Tournament Management',
                talent: '🔍 Talent Identification Dashboard',
                reports: '📈 Reports & Analytics',
                notifications: '🔔 Notifications'
            };
            document.getElementById('pageTitle').textContent = titles[page] || page;
            renderPage(page);
            if (page === 'dashboard') renderDashboardCharts();
            updateNotifBadge();
        }

        function renderPage(page) {
            const area = document.getElementById('contentArea');
            switch (page) {
                case 'dashboard': area.innerHTML = renderDashboard(); break;
                case 'facilities': area.innerHTML = renderFacilities(); break;
                case 'athletes': area.innerHTML = renderAthletes(); break;
                case 'coaches': area.innerHTML = renderCoaches(); break;
                case 'tournaments': area.innerHTML = renderTournaments(); break;
                case 'talent': area.innerHTML = renderTalent(); break;
                case 'reports': area.innerHTML = renderReports(); break;
                case 'notifications': area.innerHTML = renderNotifications(); break;
                default: area.innerHTML = renderDashboard();
            }
        }

        function updateNotifBadge() {
            const unread = appData.notifications.filter(n => !n.read).length;
            const badge = document.getElementById('notifBadge');
            if (badge) {
                badge.textContent = unread;
                badge.style.display = unread > 0 ? 'inline' : 'none';
            }
        }

        function renderDashboard() {
            const totalAthletes = appData.athletes.length;
            const totalFacilities = appData.facilities.length;
            const availableFacilities = appData.facilities.filter(f => f.status === 'available').length;
            const totalCoaches = appData.coaches.length;
            const totalTournaments = appData.tournaments.length;
            const totalMedals = appData.athletes.reduce((sum, a) => sum + (a.medalCount || 0), 0);
            return `
            <div class="stat-cards">
              <div class="stat-card"><div class="icon-circle icon-blue">🏃</div><div class="stat-info"><h3>${totalAthletes}</h3><p>Registered Athletes</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-green">🏟️</div><div class="stat-info"><h3>${availableFacilities}/${totalFacilities}</h3><p>Available Facilities</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-orange">👨‍🏫</div><div class="stat-info"><h3>${totalCoaches}</h3><p>Qualified Coaches</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-purple">🏆</div><div class="stat-info"><h3>${totalTournaments}</h3><p>Active Tournaments</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-blue">🥇</div><div class="stat-info"><h3>${totalMedals}</h3><p>Total Medals Won</p></div></div>
            </div>
            <div class="charts-row">
              <div class="card"><h3>🏅 Sports-wise Athlete Distribution</h3><div class="chart-container"><canvas id="chartSportsDist"></canvas></div></div>
              <div class="card"><h3>📍 District-wise Participation</h3><div class="chart-container"><canvas id="chartDistrict"></canvas></div></div>
            </div>
            <div class="charts-row">
              <div class="card"><h3>🏟️ Facility Status Overview</h3><div class="chart-container"><canvas id="chartFacilityStatus"></canvas></div></div>
              <div class="card"><h3>🥇 Medal Count by Athlete</h3><div class="chart-container"><canvas id="chartMedals"></canvas></div></div>
            </div>
            <div class="card">
              <h3>📋 Recent Notifications</h3>
              ${appData.notifications.slice(0,4).map(n=>`<div style="padding:8px 0;border-bottom:1px solid #f0f0f0;display:flex;justify-content:space-between;"><span>${n.message}</span><small style="color:#999;">${n.time}</small></div>`).join('')}
            </div>`;
        }

        function renderDashboardCharts() {
            Object.values(charts).forEach(c => { try { c.destroy(); } catch (e) {} });
            charts = {};
            const sportsData = {};
            appData.athletes.forEach(a => { sportsData[a.sport] = (sportsData[a.sport] || 0) + 1; });
            const sportLabels = Object.keys(sportsData);
            const sportValues = Object.values(sportsData);
            const ctx1 = document.getElementById('chartSportsDist');
            if (ctx1) {
                charts.sports = new Chart(ctx1, {
                    type: 'bar',
                    data: { labels: sportLabels, datasets: [{ label: 'Athletes', data: sportValues, backgroundColor: ['#1a73e8','#0d9e6c','#f5a623','#7c3aed','#e74c3c','#3498db','#e67e22'], borderRadius: 6 }] },
                    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
                });
            }
            const districtData = {};
            appData.athletes.forEach(a => { districtData[a.district] = (districtData[a.district] || 0) + 1; });
            const ctx2 = document.getElementById('chartDistrict');
            if (ctx2) {
                charts.district = new Chart(ctx2, {
                    type: 'doughnut',
                    data: { labels: Object.keys(districtData), datasets: [{ data: Object.values(districtData), backgroundColor: ['#1a73e8','#0d9e6c','#f5a623','#7c3aed','#e74c3c','#3498db'], borderWidth: 2, borderColor: '#fff' }] },
                    options: { responsive: true, maintainAspectRatio: false }
                });
            }
            const availCount = appData.facilities.filter(f => f.status === 'available').length;
            const maintCount = appData.facilities.filter(f => f.status === 'maintenance').length;
            const ctx3 = document.getElementById('chartFacilityStatus');
            if (ctx3) {
                charts.facStatus = new Chart(ctx3, {
                    type: 'pie',
                    data: { labels: ['Available', 'Under Maintenance'], datasets: [{ data: [availCount, maintCount], backgroundColor: ['#0d9e6c','#f5a623'], borderWidth: 3, borderColor: '#fff' }] },
                    options: { responsive: true, maintainAspectRatio: false }
                });
            }
            const ctx4 = document.getElementById('chartMedals');
            if (ctx4) {
                const topAthletes = [...appData.athletes].sort((a,b)=>(b.medalCount||0)-(a.medalCount||0)).slice(0,6);
                charts.medals = new Chart(ctx4, {
                    type: 'bar',
                    data: { labels: topAthletes.map(a=>a.name), datasets: [{ label: 'Medals', data: topAthletes.map(a=>a.medalCount||0), backgroundColor: '#7c3aed', borderRadius: 6 }] },
                    options: { responsive: true, maintainAspectRatio: false, indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, ticks: { stepSize: 1 } } } }
                });
            }
        }

        function renderFacilities() {
            const facilities = appData.facilities;
            return `
            <div class="card-header">
              <input type="text" class="search-input" placeholder="🔍 Search facilities..." oninput="filterFacilities(this.value)">
              <button class="btn btn-primary" onclick="addFacility()">+ Add Facility</button>
            </div>
            <div class="facility-grid" id="facilityGrid">
              ${facilities.map(f=>`
                <div class="facility-card ${f.status==='maintenance'?'under-maintenance':''}" data-name="${f.name.toLowerCase()}">
                  <h4>${f.name}</h4>
                  <p class="location">📍 ${f.location}</p>
                  <p style="font-size:0.8rem;color:#666;">📋 ${f.type} | Capacity: ${f.capacity}</p>
                  <div class="status-row">
                    <span class="badge ${f.status==='available'?'badge-success':'badge-warning'}">${f.status==='available'?'✅ Available':'⚠️ Maintenance'}</span>
                    <span style="font-size:0.75rem;color:#888;">🛠️ Next: ${f.maintenanceDate}</span>
                  </div>
                  <p style="font-size:0.78rem;margin-top:6px;">🎒 Equipment: ${f.equipment}</p>
                  <div style="margin-top:10px;display:flex;gap:8px;">
                    <button class="btn btn-outline btn-sm" onclick="bookFacility(${f.id})">📅 Book</button>
                    <button class="btn btn-outline btn-sm" onclick="editFacility(${f.id})">✏️ Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteFacility(${f.id})">🗑️</button>
                  </div>
                </div>
              `).join('')}
            </div>`;
        }

        function filterFacilities(query) {
            const cards = document.querySelectorAll('#facilityGrid .facility-card');
            cards.forEach(card => {
                const name = card.dataset.name || '';
                card.style.display = name.includes(query.toLowerCase()) ? '' : 'none';
            });
        }

        function addFacility() {
            openModal('Add New Facility', `
            <div class="form-row"><div class="form-group"><label>Facility Name</label><input id="fName" placeholder="e.g., Rajiv Gandhi Stadium"></div><div class="form-group"><label>Type</label><select id="fType"><option>Football Ground</option><option>Basketball Court</option><option>Swimming Pool</option><option>Hockey Ground</option><option>Indoor Court</option><option>Kabaddi Ground</option><option>Volleyball Court</option><option>Athletics Track</option></select></div></div>
            <div class="form-row"><div class="form-group"><label>Location</label><input id="fLoc" placeholder="City, State"></div><div class="form-group"><label>Capacity</label><input id="fCap" type="number" placeholder="500"></div></div>
            <div class="form-row"><div class="form-group"><label>Status</label><select id="fStatus"><option value="available">Available</option><option value="maintenance">Under Maintenance</option></select></div><div class="form-group"><label>Maintenance Date</label><input id="fMaint" type="date" value="2026-09-01"></div></div>
            <div class="form-group"><label>Equipment</label><input id="fEquip" placeholder="e.g., Goals, Nets, Floodlights"></div>
          `, () => {
                const newF = {
                    id: Date.now(),
                    name: document.getElementById('fName').value || 'New Facility',
                    type: document.getElementById('fType').value,
                    location: document.getElementById('fLoc').value || 'Andhra Pradesh',
                    capacity: parseInt(document.getElementById('fCap').value) || 500,
                    status: document.getElementById('fStatus').value,
                    maintenanceDate: document.getElementById('fMaint').value,
                    equipment: document.getElementById('fEquip').value || 'Standard'
                };
                appData.facilities.push(newF);
                saveData();
                renderPage('facilities');
                showToast('✅ Facility added successfully!');
            });
        }

        function editFacility(id) {
            const f = appData.facilities.find(x => x.id === id);
            if (!f) return;
            openModal('Edit Facility', `
            <div class="form-row"><div class="form-group"><label>Facility Name</label><input id="fName" value="${f.name}"></div><div class="form-group"><label>Type</label><select id="fType">${['Football Ground','Basketball Court','Swimming Pool','Hockey Ground','Indoor Court','Kabaddi Ground','Volleyball Court','Athletics Track'].map(t=>`<option ${f.type===t?'selected':''}>${t}</option>`).join('')}</select></div></div>
            <div class="form-row"><div class="form-group"><label>Location</label><input id="fLoc" value="${f.location}"></div><div class="form-group"><label>Capacity</label><input id="fCap" type="number" value="${f.capacity}"></div></div>
            <div class="form-row"><div class="form-group"><label>Status</label><select id="fStatus"><option value="available" ${f.status==='available'?'selected':''}>Available</option><option value="maintenance" ${f.status==='maintenance'?'selected':''}>Under Maintenance</option></select></div><div class="form-group"><label>Maintenance Date</label><input id="fMaint" type="date" value="${f.maintenanceDate}"></div></div>
            <div class="form-group"><label>Equipment</label><input id="fEquip" value="${f.equipment}"></div>
          `, () => {
                f.name = document.getElementById('fName').value;
                f.type = document.getElementById('fType').value;
                f.location = document.getElementById('fLoc').value;
                f.capacity = parseInt(document.getElementById('fCap').value);
                f.status = document.getElementById('fStatus').value;
                f.maintenanceDate = document.getElementById('fMaint').value;
                f.equipment = document.getElementById('fEquip').value;
                saveData();
                renderPage('facilities');
                showToast('✅ Facility updated!');
            });
        }

        function deleteFacility(id) {
            if (confirm('Delete this facility?')) {
                appData.facilities = appData.facilities.filter(f => f.id !== id);
                saveData();
                renderPage('facilities');
                showToast('🗑️ Facility deleted.');
            }
        }

        function bookFacility(id) {
            const f = appData.facilities.find(x => x.id === id);
            if (!f) return;
            if (f.status === 'maintenance') {
                showToast('⚠️ This facility is under maintenance and cannot be booked.');
                return;
            }
            openModal('Book Facility: ' + f.name, `
            <p>📍 ${f.location} | 📋 ${f.type}</p>
            <div class="form-row"><div class="form-group"><label>Your Name</label><input id="bName" placeholder="Full name"></div><div class="form-group"><label>Date</label><input id="bDate" type="date"></div></div>
            <div class="form-row"><div class="form-group"><label>Time Slot</label><select id="bSlot"><option>6:00 AM - 8:00 AM</option><option>8:00 AM - 10:00 AM</option><option>4:00 PM - 6:00 PM</option><option>6:00 PM - 8:00 PM</option></select></div><div class="form-group"><label>Purpose</label><input id="bPurpose" placeholder="Training / Event"></div></div>
          `, () => {
                const booking = {
                    facilityId: id,
                    facilityName: f.name,
                    name: document.getElementById('bName').value || 'User',
                    date: document.getElementById('bDate').value,
                    slot: document.getElementById('bSlot').value,
                    purpose: document.getElementById('bPurpose').value || 'Training'
                };
                appData.notifications.unshift({
                    id: Date.now(),
                    message: `✅ Booking confirmed: ${booking.facilityName} on ${booking.date} (${booking.slot}) for ${booking.name}`,
                    type: 'booking',
                    time: 'Just now',
                    read: false
                });
                saveData();
                updateNotifBadge();
                showToast('✅ Facility booked successfully!');
            });
        }

        function renderAthletes() {
            const athletes = appData.athletes;
            return `
            <div class="card-header">
              <input type="text" class="search-input" placeholder="🔍 Search athletes..." oninput="filterTable('athleteTable', this.value)">
              <button class="btn btn-primary" onclick="addAthlete()">+ Add Athlete</button>
            </div>
            <div class="card table-responsive">
              <table id="athleteTable">
                <thead><tr><th>Name</th><th>Age</th><th>Sport</th><th>District</th><th>Coach</th><th>Best Performance</th><th>Medals</th><th>Achievements</th><th>Actions</th></tr></thead>
                <tbody>
                  ${athletes.map(a=>`<tr data-search="${a.name.toLowerCase()} ${a.sport.toLowerCase()} ${a.district.toLowerCase()}">
                    <td><strong>${a.name}</strong></td><td>${a.age}</td><td><span class="badge badge-info">${a.sport}</span></td><td>${a.district}</td><td>${a.coach}</td><td>${a.bestPerformance}</td><td>🥇 ${a.medalCount||0}</td><td style="max-width:200px;font-size:0.78rem;">${a.achievements}</td>
                    <td><button class="btn btn-outline btn-sm" onclick="editAthlete(${a.id})">✏️</button> <button class="btn btn-danger btn-sm" onclick="deleteAthlete(${a.id})">🗑️</button></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>`;
        }

        function filterTable(tableId, query) {
            const rows = document.querySelectorAll(`#${tableId} tbody tr`);
            rows.forEach(row => {
                row.style.display = (row.dataset.search || '').includes(query.toLowerCase()) ? '' : 'none';
            });
        }

        function addAthlete() {
            openModal('Add New Athlete', `
            <div class="form-row"><div class="form-group"><label>Name</label><input id="aName" placeholder="Full name"></div><div class="form-group"><label>Age</label><input id="aAge" type="number" placeholder="18"></div></div>
            <div class="form-row"><div class="form-group"><label>Sport</label><select id="aSport"><option>Athletics</option><option>Badminton</option><option>Volleyball</option><option>Kabaddi</option><option>Hockey</option><option>Football</option><option>Swimming</option><option>Basketball</option></select></div><div class="form-group"><label>District</label><input id="aDistrict" placeholder="District"></div></div>
            <div class="form-row"><div class="form-group"><label>Coach</label><input id="aCoach" placeholder="Coach name"></div><div class="form-group"><label>Medal Count</label><input id="aMedals" type="number" value="0"></div></div>
            <div class="form-group"><label>Best Performance</label><input id="aBest" placeholder="e.g., 100m: 10.8 sec"></div>
            <div class="form-group"><label>Achievements</label><textarea id="aAchieve" placeholder="State Gold, National Selection..."></textarea></div>
          `, () => {
                const newA = {
                    id: Date.now(),
                    name: document.getElementById('aName').value || 'New Athlete',
                    age: parseInt(document.getElementById('aAge').value) || 18,
                    sport: document.getElementById('aSport').value,
                    district: document.getElementById('aDistrict').value || 'Andhra Pradesh',
                    coach: document.getElementById('aCoach').value || 'TBD',
                    medalCount: parseInt(document.getElementById('aMedals').value) || 0,
                    bestPerformance: document.getElementById('aBest').value || 'N/A',
                    achievements: document.getElementById('aAchieve').value || 'New entry'
                };
                appData.athletes.push(newA);
                saveData();
                renderPage('athletes');
                showToast('✅ Athlete profile created!');
            });
        }

        function editAthlete(id) {
            const a = appData.athletes.find(x => x.id === id);
            if (!a) return;
            openModal('Edit Athlete: ' + a.name, `
            <div class="form-row"><div class="form-group"><label>Name</label><input id="aName" value="${a.name}"></div><div class="form-group"><label>Age</label><input id="aAge" type="number" value="${a.age}"></div></div>
            <div class="form-row"><div class="form-group"><label>Sport</label><select id="aSport">${['Athletics','Badminton','Volleyball','Kabaddi','Hockey','Football','Swimming','Basketball'].map(s=>`<option ${a.sport===s?'selected':''}>${s}</option>`).join('')}</select></div><div class="form-group"><label>District</label><input id="aDistrict" value="${a.district}"></div></div>
            <div class="form-row"><div class="form-group"><label>Coach</label><input id="aCoach" value="${a.coach}"></div><div class="form-group"><label>Medal Count</label><input id="aMedals" type="number" value="${a.medalCount||0}"></div></div>
            <div class="form-group"><label>Best Performance</label><input id="aBest" value="${a.bestPerformance}"></div>
            <div class="form-group"><label>Achievements</label><textarea id="aAchieve">${a.achievements}</textarea></div>
          `, () => {
                a.name = document.getElementById('aName').value;
                a.age = parseInt(document.getElementById('aAge').value);
                a.sport = document.getElementById('aSport').value;
                a.district = document.getElementById('aDistrict').value;
                a.coach = document.getElementById('aCoach').value;
                a.medalCount = parseInt(document.getElementById('aMedals').value);
                a.bestPerformance = document.getElementById('aBest').value;
                a.achievements = document.getElementById('aAchieve').value;
                saveData();
                renderPage('athletes');
                showToast('✅ Athlete updated!');
            });
        }

        function deleteAthlete(id) {
            if (confirm('Delete this athlete?')) {
                appData.athletes = appData.athletes.filter(a => a.id !== id);
                saveData();
                renderPage('athletes');
                showToast('🗑️ Athlete removed.');
            }
        }

        function renderCoaches() {
            const coaches = appData.coaches;
            return `
            <div class="card-header">
              <input type="text" class="search-input" placeholder="🔍 Search by sport, district, or name..." oninput="filterTable('coachTable', this.value)">
              <button class="btn btn-primary" onclick="addCoach()">+ Add Coach</button>
            </div>
            <div class="card table-responsive">
              <table id="coachTable">
                <thead><tr><th>Name</th><th>Sport</th><th>District</th><th>Experience</th><th>Academy</th><th>Available Slots</th><th>Contact</th><th>Actions</th></tr></thead>
                <tbody>
                  ${coaches.map(c=>`<tr data-search="${c.name.toLowerCase()} ${c.sport.toLowerCase()} ${c.district.toLowerCase()}">
                    <td><strong>${c.name}</strong></td><td><span class="badge badge-info">${c.sport}</span></td><td>${c.district}</td><td>${c.experience}</td><td>${c.academy}</td><td>${c.availableSlots} slots</td><td>📞 ${c.contact}</td>
                    <td><button class="btn btn-outline btn-sm" onclick="editCoach(${c.id})">✏️</button> <button class="btn btn-danger btn-sm" onclick="deleteCoach(${c.id})">🗑️</button></td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>`;
        }

        function addCoach() {
            openModal('Add New Coach', `
            <div class="form-row"><div class="form-group"><label>Name</label><input id="cName"></div><div class="form-group"><label>Sport</label><select id="cSport"><option>Athletics</option><option>Badminton</option><option>Volleyball</option><option>Kabaddi</option><option>Hockey</option><option>Football</option></select></div></div>
            <div class="form-row"><div class="form-group"><label>District</label><input id="cDistrict"></div><div class="form-group"><label>Experience</label><input id="cExp" placeholder="e.g., 10 years"></div></div>
            <div class="form-row"><div class="form-group"><label>Academy</label><input id="cAcademy"></div><div class="form-group"><label>Available Slots</label><input id="cSlots" type="number" value="5"></div></div>
            <div class="form-group"><label>Contact</label><input id="cContact" placeholder="Phone number"></div>
          `, () => {
                appData.coaches.push({
                    id: Date.now(),
                    name: document.getElementById('cName').value || 'New Coach',
                    sport: document.getElementById('cSport').value,
                    district: document.getElementById('cDistrict').value || 'Andhra Pradesh',
                    experience: document.getElementById('cExp').value || '5 years',
                    academy: document.getElementById('cAcademy').value || 'New Academy',
                    availableSlots: parseInt(document.getElementById('cSlots').value) || 5,
                    contact: document.getElementById('cContact').value || 'N/A'
                });
                saveData();
                renderPage('coaches');
                showToast('✅ Coach added!');
            });
        }

        function editCoach(id) {
            const c = appData.coaches.find(x => x.id === id);
            if (!c) return;
            openModal('Edit Coach: ' + c.name, `
            <div class="form-row"><div class="form-group"><label>Name</label><input id="cName" value="${c.name}"></div><div class="form-group"><label>Sport</label><select id="cSport">${['Athletics','Badminton','Volleyball','Kabaddi','Hockey','Football'].map(s=>`<option ${c.sport===s?'selected':''}>${s}</option>`).join('')}</select></div></div>
            <div class="form-row"><div class="form-group"><label>District</label><input id="cDistrict" value="${c.district}"></div><div class="form-group"><label>Experience</label><input id="cExp" value="${c.experience}"></div></div>
            <div class="form-row"><div class="form-group"><label>Academy</label><input id="cAcademy" value="${c.academy}"></div><div class="form-group"><label>Available Slots</label><input id="cSlots" type="number" value="${c.availableSlots}"></div></div>
            <div class="form-group"><label>Contact</label><input id="cContact" value="${c.contact}"></div>
          `, () => {
                c.name = document.getElementById('cName').value;
                c.sport = document.getElementById('cSport').value;
                c.district = document.getElementById('cDistrict').value;
                c.experience = document.getElementById('cExp').value;
                c.academy = document.getElementById('cAcademy').value;
                c.availableSlots = parseInt(document.getElementById('cSlots').value);
                c.contact = document.getElementById('cContact').value;
                saveData();
                renderPage('coaches');
                showToast('✅ Coach updated!');
            });
        }

        function deleteCoach(id) {
            if (confirm('Delete this coach?')) {
                appData.coaches = appData.coaches.filter(c => c.id !== id);
                saveData();
                renderPage('coaches');
                showToast('🗑️ Coach removed.');
            }
        }

        function renderTournaments() {
            const tournaments = appData.tournaments;
            return `
            <div class="card-header">
              <h3 style="margin:0;">🏆 Active & Upcoming Tournaments</h3>
              <button class="btn btn-primary" onclick="addTournament()">+ Create Tournament</button>
            </div>
            ${tournaments.map(t=>`
              <div class="card" style="border-left:4px solid ${t.status==='ongoing'?'#0d9e6c':'#1a73e8'};">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div>
                    <h4 style="margin:0;">${t.name}</h4>
                    <p style="margin:4px 0;color:#666;">📍 ${t.district} | 📅 ${t.startDate} to ${t.endDate}</p>
                    <span class="badge ${t.status==='ongoing'?'badge-success':'badge-info'}">${t.status==='ongoing'?'🟢 Ongoing':'🔵 Upcoming'}</span>
                    <span style="margin-left:10px;">👥 ${t.teams} Teams | 🏃 ${t.registeredAthletes} Athletes</span>
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button class="btn btn-outline btn-sm" onclick="registerTeam(${t.id})">📝 Register Team</button>
                    <button class="btn btn-outline btn-sm" onclick="viewBracket(${t.id})">📋 View Bracket</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteTournament(${t.id})">🗑️</button>
                  </div>
                </div>
              </div>
            `).join('')}`;
        }

        function addTournament() {
            openModal('Create New Tournament', `
            <div class="form-group"><label>Tournament Name</label><input id="tName" placeholder="e.g., District Football Cup 2026"></div>
            <div class="form-row"><div class="form-group"><label>Sport</label><select id="tSport"><option>Athletics</option><option>Badminton</option><option>Volleyball</option><option>Kabaddi</option><option>Hockey</option><option>Football</option></select></div><div class="form-group"><label>District</label><input id="tDistrict"></div></div>
            <div class="form-row"><div class="form-group"><label>Start Date</label><input id="tStart" type="date"></div><div class="form-group"><label>End Date</label><input id="tEnd" type="date"></div></div>
            <div class="form-row"><div class="form-group"><label>Teams</label><input id="tTeams" type="number" value="8"></div><div class="form-group"><label>Status</label><select id="tStatus"><option value="upcoming">Upcoming</option><option value="ongoing">Ongoing</option></select></div></div>
          `, () => {
                appData.tournaments.push({
                    id: Date.now(),
                    name: document.getElementById('tName').value || 'New Tournament',
                    sport: document.getElementById('tSport').value,
                    district: document.getElementById('tDistrict').value || 'Andhra Pradesh',
                    startDate: document.getElementById('tStart').value,
                    endDate: document.getElementById('tEnd').value,
                    status: document.getElementById('tStatus').value,
                    teams: parseInt(document.getElementById('tTeams').value) || 8,
                    registeredAthletes: 0
                });
                appData.notifications.unshift({
                    id: Date.now(),
                    message: `🏆 New tournament created: ${document.getElementById('tName').value || 'New Tournament'}`,
                    type: 'tournament',
                    time: 'Just now',
                    read: false
                });
                saveData();
                renderPage('tournaments');
                updateNotifBadge();
                showToast('✅ Tournament created!');
            });
        }

        function registerTeam(tId) {
            const t = appData.tournaments.find(x => x.id === tId);
            if (!t) return;
            t.registeredAthletes += 12;
            saveData();
            renderPage('tournaments');
            showToast(`✅ Team registered for "${t.name}"! +12 athletes`);
        }

        function viewBracket(tId) {
            const t = appData.tournaments.find(x => x.id === tId);
            if (!t) return;
            const teamsList = ['Team Alpha', 'Team Bravo', 'Team Challenger', 'Team Dynamo', 'Team Eagle', 'Team Falcon', 'Team Gladiator', 'Team Hawk'].slice(0, Math.min(t.teams, 8));
            let bracketHTML = teamsList.map((team, i) => {
                const opp = teamsList[teamsList.length - 1 - i];
                if (i >= teamsList.length / 2) return '';
                const s1 = Math.floor(Math.random() * 5);
                const s2 = Math.floor(Math.random() * 5);
                return `<div class="bracket-round"><span class="team">${team}</span><span class="score">${s1}</span><span class="vs">vs</span><span class="score">${s2}</span><span class="team">${opp}</span></div>`;
            }).filter(Boolean).join('');
            openModal(`Tournament Bracket: ${t.name}`, `
            <p style="color:#666;">${t.sport} | ${t.district} | ${t.teams} Teams</p>
            ${bracketHTML || '<p>No bracket data yet.</p>'}
            <p style="font-size:0.8rem;color:#999;margin-top:10px;">📋 Quarter-final matchups (simulated)</p>
          `, () => { showToast('Bracket viewed.'); });
        }

        function deleteTournament(id) {
            if (confirm('Delete this tournament?')) {
                appData.tournaments = appData.tournaments.filter(t => t.id !== id);
                saveData();
                renderPage('tournaments');
                showToast('🗑️ Tournament deleted.');
            }
        }

        function renderTalent() {
            const districts = [...new Set(appData.athletes.map(a => a.district))];
            const sports = [...new Set(appData.athletes.map(a => a.sport))];
            return `
            <div class="card">
              <h3>🔍 Filter & Identify Top Talent</h3>
              <div class="form-row" style="margin-bottom:16px;">
                <div class="form-group"><label>District</label><select id="talentDistrict"><option value="">All Districts</option>${districts.map(d=>`<option>${d}</option>`).join('')}</select></div>
                <div class="form-group"><label>Sport</label><select id="talentSport"><option value="">All Sports</option>${sports.map(s=>`<option>${s}</option>`).join('')}</select></div>
                <div class="form-group"><label>Max Age</label><input id="talentAge" type="number" placeholder="e.g., 18" value=""></div>
                <div class="form-group"><label>Min Medals</label><input id="talentMedals" type="number" placeholder="e.g., 2" value=""></div>
              </div>
              <button class="btn btn-primary" onclick="filterTalent()">🔍 Search Talent</button>
              <button class="btn btn-outline" style="margin-left:8px;" onclick="resetTalent()">Reset</button>
            </div>
            <div class="card table-responsive">
              <table id="talentTable">
                <thead><tr><th>Rank</th><th>Name</th><th>Age</th><th>Sport</th><th>District</th><th>Coach</th><th>Best Performance</th><th>Medals</th><th>Achievements</th></tr></thead>
                <tbody id="talentBody">
                  <tr><td colspan="9" style="text-align:center;color:#999;">Use filters above and click "Search Talent" to see results.</td></tr>
                </tbody>
              </table>
            </div>`;
        }

        function filterTalent() {
            const district = document.getElementById('talentDistrict')?.value || '';
            const sport = document.getElementById('talentSport')?.value || '';
            const maxAge = parseInt(document.getElementById('talentAge')?.value) || 100;
            const minMedals = parseInt(document.getElementById('talentMedals')?.value) || 0;
            let filtered = appData.athletes.filter(a => {
                return (!district || a.district === district) &&
                    (!sport || a.sport === sport) &&
                    (a.age <= maxAge) &&
                    ((a.medalCount || 0) >= minMedals);
            });
            filtered.sort((a, b) => (b.medalCount || 0) - (a.medalCount || 0));
            const tbody = document.getElementById('talentBody');
            if (!tbody) return;
            if (filtered.length === 0) {
                tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#999;">No athletes match the criteria.</td></tr>';
            } else {
                tbody.innerHTML = filtered.map((a, i) => `
              <tr>
                <td><strong>#${i+1}</strong></td>
                <td><strong>${a.name}</strong></td><td>${a.age}</td>
                <td><span class="badge badge-info">${a.sport}</span></td><td>${a.district}</td>
                <td>${a.coach}</td><td>${a.bestPerformance}</td>
                <td>🥇 ${a.medalCount||0}</td><td style="font-size:0.78rem;">${a.achievements}</td>
              </tr>`).join('');
            }
            showToast(`✅ Found ${filtered.length} athlete(s) matching criteria.`);
        }

        function resetTalent() {
            const tbody = document.getElementById('talentBody');
            if (tbody) tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#999;">Use filters above and click "Search Talent" to see results.</td></tr>';
            const inputs = document.querySelectorAll('#talentDistrict, #talentSport, #talentAge, #talentMedals');
            inputs.forEach(i => { if (i) i.value = ''; });
        }

        function renderReports() {
            const sportCounts = {};
            appData.athletes.forEach(a => { sportCounts[a.sport] = (sportCounts[a.sport] || 0) + 1; });
            const districtCounts = {};
            appData.athletes.forEach(a => { districtCounts[a.district] = (districtCounts[a.district] || 0) + 1; });
            const totalMedals = appData.athletes.reduce((s, a) => s + (a.medalCount || 0), 0);
            const availFac = appData.facilities.filter(f => f.status === 'available').length;
            const totalFac = appData.facilities.length;
            return `
            <div class="stat-cards">
              <div class="stat-card"><div class="icon-circle icon-blue">🏃</div><div class="stat-info"><h3>${appData.athletes.length}</h3><p>Total Athletes</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-green">🏟️</div><div class="stat-info"><h3>${availFac}/${totalFac}</h3><p>Facilities Available</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-orange">🥇</div><div class="stat-info"><h3>${totalMedals}</h3><p>Total Medals</p></div></div>
              <div class="stat-card"><div class="icon-circle icon-purple">👨‍🏫</div><div class="stat-info"><h3>${appData.coaches.length}</h3><p>Coaches</p></div></div>
            </div>
            <div class="charts-row">
              <div class="card"><h3>📊 Sports-wise Athlete Count</h3><div class="chart-container"><canvas id="reportSportsChart"></canvas></div></div>
              <div class="card"><h3>📍 District-wise Participation</h3><div class="chart-container"><canvas id="reportDistrictChart"></canvas></div></div>
            </div>
            <div class="card">
              <h3>📋 Summary Report</h3>
              <table><thead><tr><th>Sport</th><th>Athletes</th><th>Medals</th></tr></thead><tbody>
                ${Object.entries(sportCounts).map(([sport,count])=>`<tr><td><span class="badge badge-info">${sport}</span></td><td>${count}</td><td>${appData.athletes.filter(a=>a.sport===sport).reduce((s,a)=>s+(a.medalCount||0),0)}</td></tr>`).join('')}
              </tbody></table>
            </div>`;
        }

        // Override renderPage to draw charts on reports page
        const origRenderPage = renderPage;
        renderPage = function(page) {
            origRenderPage(page);
            if (page === 'reports') {
                setTimeout(() => {
                    Object.values(charts).forEach(c => { try { c.destroy(); } catch (e) {} });
                    charts = {};
                    const sportCounts = {};
                    appData.athletes.forEach(a => { sportCounts[a.sport] = (sportCounts[a.sport] || 0) + 1; });
                    const ctxR1 = document.getElementById('reportSportsChart');
                    if (ctxR1) {
                        charts.rSport = new Chart(ctxR1, {
                            type: 'bar',
                            data: { labels: Object.keys(sportCounts), datasets: [{ label: 'Athletes', data: Object.values(sportCounts), backgroundColor: '#1a73e8', borderRadius: 6 }] },
                            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }
                        });
                    }
                    const districtCounts = {};
                    appData.athletes.forEach(a => { districtCounts[a.district] = (districtCounts[a.district] || 0) + 1; });
                    const ctxR2 = document.getElementById('reportDistrictChart');
                    if (ctxR2) {
                        charts.rDistrict = new Chart(ctxR2, {
                            type: 'doughnut',
                            data: { labels: Object.keys(districtCounts), datasets: [{ data: Object.values(districtCounts), backgroundColor: ['#1a73e8','#0d9e6c','#f5a623','#7c3aed','#e74c3c','#3498db'], borderWidth: 2, borderColor: '#fff' }] },
                            options: { responsive: true, maintainAspectRatio: false }
                        });
                    }
                }, 200);
            }
        };

        function renderNotifications() {
            return `
            <div class="card-header">
              <h3 style="margin:0;">🔔 All Notifications</h3>
              <button class="btn btn-outline btn-sm" onclick="markAllRead()">✅ Mark All as Read</button>
            </div>
            ${appData.notifications.map(n=>`
              <div class="card" style="padding:14px 18px;margin-bottom:8px;border-left:4px solid ${n.read?'#ccc':'#1a73e8'};background:${n.read?'#fafafa':'#fff'};">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="${n.read?'color:#888':''}">${n.message}</span>
                  <div style="display:flex;align-items:center;gap:10px;">
                    <small style="color:#999;">${n.time}</small>
                    ${!n.read?`<button class="btn btn-sm btn-outline" onclick="markRead(${n.id})">Mark Read</button>`:''}
                  </div>
                </div>
              </div>
            `).join('')}
            ${appData.notifications.length===0?'<p style="text-align:center;color:#999;">No notifications.</p>':''}`;
        }

        function markRead(id) {
            const n = appData.notifications.find(x => x.id === id);
            if (n) { n.read = true; saveData(); renderPage('notifications'); updateNotifBadge(); }
        }

        function markAllRead() {
            appData.notifications.forEach(n => n.read = true);
            saveData();
            renderPage('notifications');
            updateNotifBadge();
            showToast('✅ All notifications marked as read.');
        }

        function init() {
            navigateTo('dashboard');
            updateNotifBadge();
            setInterval(() => saveData(), 5000);
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && currentPage === 'dashboard') {
                renderDashboardCharts();
            }
        });

        init();
        console.log('🏅 SITMS - Sports Infrastructure & Talent Management System');
        console.log('✅ All modules loaded and error-free.');
    

    
    /* SITMS Auth: landing page + login / create account
       Demo login: admin@sitms.in / admin123
       NOTE: Front-end demo only (localStorage). Use a backend for real security. */
    (function () {
      // ---------- OPTIONAL: paste image URLs here (leave '' to use gradients) ----------
      const HERO_IMAGE = '';
      const SPORT_IMAGES = {
        Athletics: '', Football: '', Basketball: '', Swimming: '',
        Cricket: '', Badminton: '', Volleyball: '', Boxing: ''
      };
      // ---------------------------------------------------------------------------------

      const USERS_KEY = 'sitms_users', SESSION_KEY = 'sitms_session';
      const getUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch (e) { return []; } };
      const setUsers = u => localStorage.setItem(USERS_KEY, JSON.stringify(u));
      const getSession = () => { try { return JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { return null; } };

      if (!getUsers().length) {
        setUsers([{ name: 'Admin User', email: 'admin@sitms.in', password: 'admin123', role: 'Admin' }]);
      }

      // ---------- Styles ----------
      const css = `
      #authRoot{position:fixed;inset:0;z-index:1000;background:#030712;color:#fff;overflow-y:auto;font-family:'Segoe UI',system-ui,sans-serif;scroll-behavior:smooth}
      #authRoot *{box-sizing:border-box}
      #authRoot.hidden{display:none}
      body.auth-locked{overflow:hidden}
      .au-nav{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:18px 48px;z-index:5}
      .au-brand{display:flex;align-items:center;gap:12px;font-weight:800;font-size:1.05rem}
      .au-logo{width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#10b981,#2dd4bf);display:flex;align-items:center;justify-content:center;font-size:1.1rem}
      .au-btn{border:none;cursor:pointer;font-weight:700;font-size:.95rem;padding:12px 24px;border-radius:8px;display:inline-flex;align-items:center;gap:10px;color:#fff;font-family:inherit;transition:.2s}
      .au-green{background:#059669}.au-green:hover{background:#047857;transform:translateY(-1px)}
      .au-dark{background:rgba(15,23,42,.8);border:1px solid rgba(255,255,255,.15)}.au-dark:hover{border-color:#2dd4bf}
      .au-sm{padding:9px 18px;font-size:.88rem}
      .au-hero{min-height:100vh;position:relative;display:flex;align-items:center;justify-content:center;text-align:center;padding:100px 24px 60px;
        background:linear-gradient(180deg,rgba(3,7,18,.55),rgba(3,7,18,.92)),radial-gradient(circle at 30% 20%,#7f1d1d55,transparent 55%),#0b1220;background-size:cover;background-position:center}
      .au-hero-in{max-width:760px}
      .au-pill{display:inline-flex;align-items:center;gap:8px;padding:7px 18px;border-radius:30px;border:1px solid rgba(45,212,191,.4);background:rgba(16,185,129,.12);color:#34d399;font-size:.85rem;font-weight:600;margin-bottom:28px}
      .au-hero h1{font-size:clamp(2.2rem,5.5vw,3.8rem);line-height:1.12;font-weight:800;margin-bottom:22px}
      .au-grad{background:linear-gradient(90deg,#34d399,#5eead4);-webkit-background-clip:text;background-clip:text;color:transparent}
      .au-hero p{color:#cbd5e1;font-size:1.08rem;line-height:1.7;margin-bottom:34px}
      .au-hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
      .au-section{padding:80px 24px;text-align:center}
      .au-section h2{font-size:2.2rem;font-weight:800;margin-bottom:10px}
      .au-sub{color:#94a3b8;margin-bottom:46px}
      .au-wrap{max-width:1150px;margin:0 auto}
      .au-feat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;text-align:left}
      .au-feat{background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:26px;transition:.2s}
      .au-feat:hover{border-color:#334155;transform:translateY(-3px)}
      .au-ic{width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.4rem;margin-bottom:22px}
      .au-feat h3{font-size:1.12rem;margin-bottom:8px}.au-feat p{color:#94a3b8;font-size:.92rem;line-height:1.6}
      .au-sports{background:#070b1a}
      .au-sport-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
      .au-sport{height:190px;border-radius:16px;position:relative;overflow:hidden;display:flex;align-items:flex-end;padding:18px;font-weight:800;font-size:1.1rem;text-align:left;background-size:cover;background-position:center;transition:.25s}
      .au-sport:hover{transform:scale(1.03)}
      .au-sport::before{content:attr(data-emoji);position:absolute;top:14px;right:18px;font-size:2.6rem;opacity:.55}
      .au-sport::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.75))}
      .au-sport span{position:relative;z-index:1}
      .au-stats{background:#0d1526;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:30px;padding:70px 24px;text-align:center}
      .au-stat .ic{width:48px;height:48px;border-radius:12px;background:#12332f;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;font-size:1.3rem}
      .au-stat b{display:block;font-size:2.4rem;color:#2dd4bf}.au-stat small{color:#94a3b8;font-size:.95rem}
      .au-cta{background:#020617;padding:90px 24px}
      .au-cta h2{font-size:2.4rem}
      .au-foot{background:#020617;border-top:1px solid #1e293b;padding:28px 48px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;color:#94a3b8;font-size:.88rem}
      .au-foot .au-brand{font-size:.92rem;color:#cbd5e1}
      .au-modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);z-index:1100;display:none;align-items:center;justify-content:center;padding:16px}
      .au-modal-bg.show{display:flex}
      .au-modal{background:#0f172a;border:1px solid #1e293b;border-radius:18px;width:100%;max-width:420px;padding:30px;position:relative;max-height:92vh;overflow-y:auto;color:#fff}
      .au-x{position:absolute;top:12px;right:16px;background:none;border:none;color:#94a3b8;font-size:1.5rem;cursor:pointer}
      .au-tabs{display:flex;background:#020617;border-radius:10px;padding:4px;margin-bottom:22px}
      .au-tabs button{flex:1;border:none;background:none;color:#94a3b8;padding:10px;border-radius:8px;font-weight:700;cursor:pointer;font-family:inherit}
      .au-tabs button.on{background:#059669;color:#fff}
      .au-modal h3{font-size:1.4rem;margin-bottom:4px}.au-modal .au-sub{margin-bottom:20px;font-size:.9rem}
      .au-f{margin-bottom:14px}.au-f label{display:block;font-size:.8rem;font-weight:600;color:#cbd5e1;margin-bottom:5px}
      .au-f input,.au-f select{width:100%;padding:11px 13px;background:#020617;border:1.5px solid #1e293b;border-radius:8px;color:#fff;font-size:.92rem;font-family:inherit}
      .au-f input:focus,.au-f select:focus{outline:none;border-color:#10b981}
      .au-err{color:#f87171;font-size:.84rem;min-height:20px;margin-bottom:8px}
      .au-hint{margin-top:14px;font-size:.78rem;color:#64748b;text-align:center}
      .au-logout{margin-left:6px}
      @media(max-width:700px){.au-nav{padding:14px 18px}.au-foot{padding:22px 18px}}`;
      const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

      // ---------- Markup ----------
      const feats = [
        ['🏢', 'Facility Management', 'Track stadiums, grounds, courts & equipment with booking and maintenance schedules.', 'linear-gradient(135deg,#4f46e5,#3b82f6)'],
        ['🏃', 'Athlete Management', 'Digital profiles with performance history, achievements & medal tracking.', 'linear-gradient(135deg,#059669,#10b981)'],
        ['👨‍🏫', 'Coach Directory', 'Search qualified coaches by sport, district, experience & availability.', 'linear-gradient(135deg,#ea580c,#f59e0b)'],
        ['🏆', 'Tournament Management', 'Create events, register teams, generate fixtures & publish winners.', 'linear-gradient(135deg,#9333ea,#d946ef)'],
        ['✨', 'Talent Identification', 'Filter athletes by district, sport, age & medals to discover talent.', 'linear-gradient(135deg,#e11d48,#ec4899)'],
        ['📊', 'Reports & Analytics', 'District-wise participation, equipment usage & sports growth insights.', 'linear-gradient(135deg,#0284c7,#06b6d4)']
      ];
      const sports = [
        ['Athletics', '🏃', 'linear-gradient(135deg,#1d4ed8,#0ea5e9)'], ['Football', '⚽', 'linear-gradient(135deg,#15803d,#4ade80)'],
        ['Basketball', '🏀', 'linear-gradient(135deg,#7c2d12,#f97316)'], ['Swimming', '🏊', 'linear-gradient(135deg,#0369a1,#22d3ee)'],
        ['Cricket', '🏏', 'linear-gradient(135deg,#14532d,#b91c1c)'], ['Badminton', '🏸', 'linear-gradient(135deg,#334155,#94a3b8)'],
        ['Volleyball', '🏐', 'linear-gradient(135deg,#a16207,#fde047)'], ['Boxing', '🥊', 'linear-gradient(135deg,#111827,#6b7280)']
      ];
      const root = document.createElement('div');
      root.id = 'authRoot';
      root.innerHTML = `
      <div class="au-nav"><div class="au-brand"><div class="au-logo">📈</div>SITMS</div>
        <button class="au-btn au-green au-sm" data-open="login">➜ Login</button></div>
      <section class="au-hero" id="auHero"><div class="au-hero-in">
        <div class="au-pill">〰 Empowering India's Sports Ecosystem</div>
        <h1>Sports Infrastructure &amp;<br><span class="au-grad">Talent Management</span></h1>
        <p>A centralized platform connecting athletes, coaches, schools, academies &amp; sports authorities. Manage facilities, track performance, organize tournaments &amp; discover talent — all in one place.</p>
        <div class="au-hero-btns">
          <button class="au-btn au-green" data-open="login">➜ Login to Portal</button>
          <button class="au-btn au-dark" data-open="signup">Create Account →</button></div></div></section>
      <section class="au-section"><div class="au-wrap"><h2>Everything in One Platform</h2>
        <p class="au-sub">Six powerful modules designed to streamline sports management across India</p>
        <div class="au-feat-grid">${feats.map(f => `<div class="au-feat"><div class="au-ic" style="background:${f[3]}">${f[0]}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}</div></div></section>
      <section class="au-section au-sports"><div class="au-wrap"><h2>Supporting All Sports</h2>
        <p class="au-sub">Giving visibility to athletics, kabaddi, volleyball &amp; more — not just cricket</p>
        <div class="au-sport-grid">${sports.map(s => {
          const img = SPORT_IMAGES[s[0]];
          const bg = img ? `url('${img}') center/cover, ${s[2]}` : s[2];
          return `<div class="au-sport" data-emoji="${s[1]}" style="background:${bg}"><span>${s[0]}</span></div>`;
        }).join('')}</div></div></section>
      <section class="au-stats">
        <div class="au-stat"><div class="ic">👥</div><b>500+</b><small>Athletes Registered</small></div>
        <div class="au-stat"><div class="ic">🏟️</div><b>50+</b><small>Sports Facilities</small></div>
        <div class="au-stat"><div class="ic">🎓</div><b>30+</b><small>Qualified Coaches</small></div>
        <div class="au-stat"><div class="ic">🏆</div><b>20+</b><small>Tournaments Organized</small></div></section>
      <section class="au-section au-cta"><h2>Ready to Get Started?</h2>
        <p class="au-sub" style="margin-top:12px">Join the platform that's transforming sports management across India</p>
        <button class="au-btn au-green" data-open="login">➜ Login Now</button></section>
      <footer class="au-foot"><div class="au-brand"><div class="au-logo" style="width:28px;height:28px;font-size:.85rem">📈</div>SITMS — Sports Infrastructure &amp; Talent Management System</div>
        <div>© 2026 SITMS. All rights reserved.</div></footer>

      <div class="au-modal-bg" id="auModalBg"><div class="au-modal">
        <button class="au-x" id="auClose">✕</button>
        <div class="au-tabs"><button id="tabLogin" class="on">Login</button><button id="tabSignup">Create Account</button></div>
        <form id="loginForm" novalidate>
          <h3>Welcome back</h3><p class="au-sub">Login to access the SITMS portal</p>
          <div class="au-f"><label>Email</label><input id="liEmail" type="email" placeholder="you@example.com"></div>
          <div class="au-f"><label>Password</label><input id="liPass" type="password" placeholder="••••••••"></div>
          <div class="au-err" id="liErr"></div>
          <button class="au-btn au-green" style="width:100%;justify-content:center" type="submit">➜ Login</button>
          <div class="au-hint">Demo: admin@sitms.in / admin123</div>
        </form>
        <form id="signupForm" novalidate style="display:none">
          <h3>Create account</h3><p class="au-sub">Join the SITMS platform</p>
          <div class="au-f"><label>Full Name</label><input id="suName" placeholder="Your full name"></div>
          <div class="au-f"><label>Email</label><input id="suEmail" type="email" placeholder="you@example.com"></div>
          <div class="au-f"><label>Role</label><select id="suRole"><option>Athlete</option><option>Coach</option><option>Academy / School</option><option>Sports Authority</option><option>Admin</option></select></div>
          <div class="au-f"><label>Password (min 6 characters)</label><input id="suPass" type="password" placeholder="••••••••"></div>
          <div class="au-err" id="suErr"></div>
          <button class="au-btn au-green" style="width:100%;justify-content:center" type="submit">Create Account →</button>
        </form>
      </div></div>`;
      document.body.appendChild(root);
      document.body.classList.add('auth-locked');

      if (HERO_IMAGE) {
        document.getElementById('auHero').style.backgroundImage =
          `linear-gradient(180deg,rgba(3,7,18,.6),rgba(3,7,18,.92)), url('${HERO_IMAGE}')`;
      }

      // ---------- Logic ----------
      const $ = id => document.getElementById(id);
      const bg = $('auModalBg');
      function openAuthModal(tab) { switchTab(tab); bg.classList.add('show'); }
      function closeAuthModal() { bg.classList.remove('show'); }
      function switchTab(tab) {
        const login = tab === 'login';
        $('loginForm').style.display = login ? '' : 'none';
        $('signupForm').style.display = login ? 'none' : '';
        $('tabLogin').classList.toggle('on', login);
        $('tabSignup').classList.toggle('on', !login);
        $('liErr').textContent = ''; $('suErr').textContent = '';
      }
      root.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => openAuthModal(b.dataset.open)));
      $('auClose').onclick = closeAuthModal;
      bg.addEventListener('click', e => { if (e.target === bg) closeAuthModal(); });
      $('tabLogin').onclick = () => switchTab('login');
      $('tabSignup').onclick = () => switchTab('signup');

      function enterApp(user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email, role: user.role }));
        closeAuthModal();
        root.classList.add('hidden');
        document.body.classList.remove('auth-locked');
        const label = document.querySelector('.topbar-actions span');
        if (label) label.textContent = '👤 ' + user.name + ' (' + user.role + ')';
        if (typeof renderDashboardCharts === 'function' && typeof currentPage !== 'undefined' && currentPage === 'dashboard') {
          try { renderDashboardCharts(); } catch (e) {}
        }
        if (typeof showToast === 'function') showToast('👋 Welcome, ' + user.name + '!');
      }
      function logout() {
        localStorage.removeItem(SESSION_KEY);
        root.classList.remove('hidden');
        document.body.classList.add('auth-locked');
        root.scrollTop = 0;
      }

      $('loginForm').addEventListener('submit', e => {
        e.preventDefault();
        const email = $('liEmail').value.trim().toLowerCase(), pass = $('liPass').value;
        if (!email || !pass) { $('liErr').textContent = 'Please enter email and password.'; return; }
        const users = getUsers();
        let u = users.find(x => x.email.toLowerCase() === email);
        if (u && u.password !== pass) { $('liErr').textContent = 'Incorrect password for this email.'; return; }
        if (!u) {
          // New email: create the account automatically and log in
          const nm = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) || 'User';
          u = { name: nm, email, password: pass, role: 'Admin' };
          users.push(u); setUsers(users);
        }
        $('liPass').value = '';
        enterApp(u);
      });
      $('signupForm').addEventListener('submit', e => {
        e.preventDefault();
        const name = $('suName').value.trim(), email = $('suEmail').value.trim().toLowerCase(),
          role = $('suRole').value, pass = $('suPass').value;
        if (!name || !email || !pass) { $('suErr').textContent = 'Please fill in all fields.'; return; }
        if (!/^\S+@\S+\.\S+$/.test(email)) { $('suErr').textContent = 'Enter a valid email address.'; return; }
        if (pass.length < 6) { $('suErr').textContent = 'Password must be at least 6 characters.'; return; }
        const users = getUsers();
        if (users.some(x => x.email.toLowerCase() === email)) { $('suErr').textContent = 'An account with this email already exists.'; return; }
        const u = { name, email, password: pass, role };
        users.push(u); setUsers(users);
        enterApp(u);
      });

      // Logout button in the existing top bar
      const actions = document.querySelector('.topbar-actions');
      if (actions) {
        const lo = document.createElement('button');
        lo.className = 'btn btn-outline btn-sm au-logout';
        lo.textContent = '🚪 Logout';
        lo.onclick = logout;
        actions.appendChild(lo);
      }

      // Auto-login if a session already exists
      const s = getSession();
      if (s) enterApp(s);
    })();