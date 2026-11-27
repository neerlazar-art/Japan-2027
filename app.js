
    (function () {
      'use strict';

      var STORAGE_KEY = 'japan2027_neer_planner_v6';

      var CITIES = GUIDE_DATA.cities; var itemGroups = GUIDE_DATA.groups;
      var state = {
        activeTab: 'master',
        done: {},
        favorites: {},
        views: { sapporo: 'unvisited', fukuoka: 'unvisited', tokyo: 'unvisited' }
      };

      function loadState() {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            var raw = window.localStorage.getItem(STORAGE_KEY);
            if (raw) {
              var parsed = JSON.parse(raw);
              if (parsed && typeof parsed === 'object') {
                if (parsed.activeTab && (parsed.activeTab === 'master' || CITIES[parsed.activeTab])) {
                  state.activeTab = parsed.activeTab;
                }
                if (parsed.done && typeof parsed.done === 'object') {
                  state.done = parsed.done;
                }
                if (parsed.favorites && typeof parsed.favorites === 'object') {
                  state.favorites = parsed.favorites;
                }
                if (parsed.views && typeof parsed.views === 'object' && parsed.viewVersion === 24) {
                  if (parsed.views.sapporo) state.views.sapporo = parsed.views.sapporo;
                  if (parsed.views.fukuoka) state.views.fukuoka = parsed.views.fukuoka;
                  if (parsed.views.tokyo) state.views.tokyo = parsed.views.tokyo;
                }
              }
            }
          }
        } catch (e) {}
      }

      window.exportGuide=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({favorites:state.favorites,done:state.done,tools:window.guideExportTools&&window.guideExportTools()})],{type:'application/json'}));a.download='japan-2027-selections.json';a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);};
      window.importGuide=async function(input){try{var x=JSON.parse(await input.files[0].text());if(!x.favorites||!x.done)throw Error();['favorites','done'].forEach(function(k){Object.keys(x[k]).forEach(function(id){if(typeof x[k][id]==='boolean')state[k][id]=x[k][id];});});if(x.tools&&window.guideImportTools)window.guideImportTools(x.tools);saveState();Object.keys(CITIES).forEach(renderCity);showToast('Selections imported');}catch(e){showToast('Invalid selection file');}input.value='';};
      function saveState() {
        try {
          if (typeof window !== 'undefined' && window.localStorage) {
            state.viewVersion = 24; window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          }
        } catch (e) {}
      }

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function mapsSearchUrl(query) {
        return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
      }

      function directionsUrl(query) {
        return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(query);
      }

      function mapLink(query, directions) {
        var label = directions ? 'Directions ↗' : 'Maps ↗';
        return '<a class="place-map-button' + (directions ? ' place-directions-button' : '') + '" href="' + escapeHtml(directions ? directionsUrl(query) : mapsSearchUrl(query)) + '" target="_blank" rel="noopener noreferrer" aria-label="' + escapeHtml((directions ? 'Get directions to ' : 'View map of ') + query) + '">' + label + '</a>';
      }

      function placeMapLinks(item) {
        var related = (extraMaps[item.id] || []).filter(function(q) { return q.toLowerCase() !== item.mapsQuery.toLowerCase(); });
        var mainPair = '<div class="place-map-pair">' + mapLink(item.mapsQuery, false) + mapLink(item.mapsQuery, true) + '</div>';
        return '<div class="place-map-links">' + (related.length ? '<div class="related-map-row"><span class="related-map-name">' + escapeHtml(item.mapsQuery) + '</span>' + mainPair + '</div>' : mainPair) +
          (related.length ? '<div class="related-map-links">' + related.map(function(q) {
            return '<div class="related-map-row"><span class="related-map-name">' + escapeHtml(q) + '</span><div class="place-map-pair">' + mapLink(q, false) + mapLink(q, true) + '</div></div>';
          }).join('') + '</div>' : '') + '</div>';
      }
      window.placeMapLinks = placeMapLinks;

      function showToast(msg) {
        try {
          var el = document.getElementById('toast-banner');
          if (!el) return;
          el.textContent = msg;
          el.style.opacity = '1';
          clearTimeout(el._timer);
          el._timer = setTimeout(function () {
            el.style.opacity = '0';
          }, 2200);
        } catch (e) {}
      }

      var extraMaps = {"sap-akarenga": ["Sapporo Clock Tower"], "sap-hokudai": ["Hokkaido University Botanic Garden"], "sap-hokkaido-museum": ["Hokkaido Museum"], "sap-otaru-banks": ["Otaru Art Base", "Former Mitsui Bank Otaru", "Otaru Stained Glass Museum"], "sap-otaru-temiya": ["Otaru North Canal"], "sap-jingisukan": ["Sapporo Beer Garden"], "sap-soup-curry": ["Soup Curry GARAKU Sapporo"], "sap-miso-ramen": ["Menya Saimi Sapporo", "Ramen Shingen Sapporo"], "sap-otaru-food": ["Kitaichi Hall Otaru"], "fuk-art-museum": ["Fukuoka City Museum"], "fuk-nagasaki": ["Dejima Nagasaki", "Glover Garden", "Oura Church", "Nagasaki Atomic Bomb Museum", "Megane Bridge Nagasaki"], "fuk-kumamoto": ["Kumamoto Prefectural Museum of Art", "Suizenji Jojuen"], "fuk-arita": ["Kyushu Ceramic Museum", "Okawachiyama"], "fuk-dazaifu": ["Dazaifu Tenmangu"], "fuk-tonkotsu": ["Ippudo Daimyo"], "fuk-mizutaki": ["Mizutaki Nagano"], "fuk-motsunabe-gyoza": ["Hakata Gion Tetsunabe"], "fuk-coffee": ["REC Coffee Tenjin"], "tyo-daikanyama-denim": ["Hollywood Ranch Market", "Nigel Cabourn Army Gym Nakameguro", "The Real McCoy’s Tokyo", "Loopwheeler Tokyo"], "tyo-ueno-denim": ["Hinoya Ueno", "Americaya Ueno"], "tyo-hillside-tsite": ["Hillside Terrace Daikanyama Tokyo"], "tyo-yok-yamate": ["Bluff No. 18 Yokohama", "Diplomat’s House Yokohama", "Berrick Hall Yokohama"], "sap-moerenuma": ["Moerenuma Park Sapporo", "Glass Pyramid HIDAMARI Sapporo"], "sap-hokkaido-shrine": ["Maruyama Park Sapporo"], "sap-hoheikan": ["Nakajima Park Sapporo"], "sap-tanukikoji-denim": ["Tanukikoji Shopping Street Sapporo", "Chikaho Underground Walkway Sapporo"], "fuk-acros": ["Tenjin Central Park Fukuoka"], "fuk-hakata-temples": ["Kushida Shrine Fukuoka", "Tochoji Temple Fukuoka"], "fuk-daimyo-yakuin": ["Yakuin Fukuoka"], "fuk-ohori-maizuru": ["Maizuru Park Fukuoka", "Fukuoka Castle Ruins"], "tyo-azabudai": ["teamLab Borderless Azabudai Hills Tokyo"], "tyo-yok-brick": ["Yokohama Red Brick Warehouse waterfront"]};
      function area(i){var n=Number(i.id.slice(-2));if(i.id==='tyo-ueno-denim')return 'Ueno';if(i.id==='tyo-daikanyama-denim')return 'Daikanyama / Nakameguro';return n<=4?'Nakameguro':n<=7?'Daikanyama':n<=9?'Shibuya / Tomigaya':'Jingumae / Harajuku';}
      var hotelDestinations = {
        sapporo: 'Richmond Hotel Sapporo Ekimae, Sapporo, Japan',
        fukuoka: 'Quintessa Hotel Fukuoka Tenjin Comic & Books, Fukuoka, Japan',
        tokyo: 'Prince Smart Inn Ebisu, Tokyo, Japan'
      };
      function renderCity(cityId) {
        try {
          var city = CITIES[cityId];
          var container = document.getElementById('panel-' + cityId);
          if (!city || !container) return;

          var currentView = state.views[cityId] || 'unvisited';
          var html = [];

          // Compact City Banner
          html.push(
            '<div class="bg-card border border-hairline rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">' +
              '<div>' +
                '<div class="text-[10px] font-semibold uppercase tracking-wider text-amber">' + escapeHtml(city.dates) + '</div>' +
                '<h2 class="font-serif text-xl sm:text-2xl font-bold text-sumi leading-tight">' + escapeHtml(city.title) + '</h2>' +
              '</div>' +
              '<a class="hotel-directions" href="' + escapeHtml('https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(hotelDestinations[cityId])) + '" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ' + escapeHtml(hotelDestinations[cityId]) + '">' +
                '<span>Base: ' + escapeHtml(city.base) + '</span>' +
                '<span class="hotel-directions-action">Directions ↗</span>' +
              '</a>' +
            '</div>'
          );

          // Editorial Category Jump Grid (nothing hidden, instant section glide)
          var navGroups = [
            { id: 'all', label: 'Everything', sub: 'All places', tone: 'ink' },
            { id: 'history', label: 'Museums & Architecture', sub: 'Art, design and history', tone: 'clay' },
            { id: 'neighborhoods', label: 'Neighborhoods', sub: 'Streets and local life', tone: 'sand' },
            { id: 'shopping', label: 'Shopping', sub: 'Clothing & stores', tone: 'ink' },
            { id: 'food', label: 'Food & Drink', sub: 'Restaurants & coffee', tone: 'clay' },
            { id: 'bathing', label: 'Geothermal Onsen', sub: 'Natural hot spring water', tone: 'mist' },
            { id: 'daytrips', label: 'Day Trips', sub: 'Nearby destinations', tone: 'sand' }
          ];

          // Organize every item cleanly into its editorial group
          var grouped = {};
          navGroups.forEach(function (g) {
            if (g.id !== 'all') grouped[g.id] = [];
          });

          city.sections.forEach(function (sec) {
            sec.items.forEach(function (item) {
              var group = itemGroups[item.id] || 'neighborhoods';
              grouped[group].push(item);
            });
          });

          navGroups = navGroups.filter(function(g){return g.id === 'all' || grouped[g.id].some(function(i){return matchesView(i, currentView);});});
          html.push(
            '<div id="' + cityId + '-nav" class="editorial-intro">' +
              
              '<div class="editorial-mosaic">'
          );

          navGroups.forEach(function (g) {
            html.push(
              '<a href="#' + cityId + '-' + g.id + '" onclick="window.jumpGuide(event,\'' + cityId + '-' + g.id + '\')" class="editorial-tile tile-' + g.tone + '">' +
                '<span class="tile-title">' + escapeHtml(g.label) + '</span>' +
                
              '</a>'
            );
          });

          html.push(
              '</div>' +
              
            '</div>'
          );

          html.push('<div id="' + cityId + '-all" class="editorial-section-anchor"></div>');

          var orderedSections = navGroups
            .filter(function (g) { return g.id !== 'all'; })
            .map(function (g) {
              return { id: g.id, title: g.label, subtitle: g.sub, items: grouped[g.id] };
            });

          var totalVisibleItems = 0;

          orderedSections.forEach(function (sec) {
            var matchingItems = sec.items.filter(function (item) {
              return matchesView(item, currentView);
            });

            if (matchingItems.length === 0) return;
            totalVisibleItems += matchingItems.length;

            html.push('<div id="' + cityId + '-' + sec.id + '" class="space-y-3 editorial-group">');
            html.push(
              '<div class="border-b border-hairline pb-2">' +
                '<h3 class="font-serif text-xl sm:text-2xl font-bold text-sumi">' + escapeHtml(sec.title) + '</h3>' +
                
              '</div>'
            );

            html.push('<div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">');
            var lastArea = '';
            if (cityId === 'tokyo' && sec.id === 'shopping') matchingItems.sort(function(a,b){return area(a).localeCompare(area(b));});
            matchingItems.forEach(function (item) {
              if(cityId === 'tokyo' && sec.id === 'shopping' && area(item)!==lastArea){lastArea=area(item);html.push('<h4 class="area-heading">'+escapeHtml(lastArea)+'</h4>');}
              var isDone = !!state.done[item.id];
              var isFav = !!state.favorites[item.id];

              var moodPills = item.moods.map(function (m) {
                var labelMap = {
                  indoors: 'Indoors',
                  walking: 'Clear Walk',
                  evening: 'Evening / Dining'
                };
                return '<span class="px-2 py-0.5 rounded-md bg-subtle text-[10px] font-medium text-sumiMuted border border-hairline">' + escapeHtml(labelMap[m] || m) + '</span>';
              }).join('');

              html.push(
                '<article data-place="' + item.id + '" class="bg-card border border-hairline rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition ' + (isDone ? 'opacity-70' : '') + '">' +
                  '<div class="space-y-2">' +
                    '<div class="flex flex-wrap items-center justify-between gap-1.5">' +
                      '<span class="px-2.5 py-0.5 rounded-md bg-amberLight/80 text-amber text-[11px] font-semibold">' + escapeHtml(item.category) + '</span>' +
                      '<div class="flex items-center gap-1">' + moodPills + '</div>' +
                    '</div>' +
                    '<h4 class="font-serif text-lg sm:text-xl font-bold text-sumi leading-snug ' + (isDone ? 'line-through text-sumiMuted' : '') + '">' +
                      escapeHtml(item.name) +
                    '</h4>' +
                    '<p class="place-description text-xs sm:text-sm text-sumiMuted leading-relaxed">' +
                      escapeHtml(item.desc) +
                    '</p>' +
                    '<div class="place-notes text-xs text-sumi bg-washi border border-hairline rounded-xl px-3 py-2 leading-relaxed">' +
                      '<span class="font-semibold text-indigo">Notes:</span> ' + escapeHtml(item.tip) +
                    '</div>' +
                  '</div>' +
                  '<div class="pt-2.5 border-t border-hairline flex flex-wrap items-center justify-between gap-2">' +
                    '<span class="place-transit text-[11px] text-sumiFaint font-medium w-full sm:w-auto">' + escapeHtml(item.transit) + '</span>' +
                    placeMapLinks(item) +
                    '<div class="flex flex-wrap items-center gap-1.5 ml-auto">' +
                      '<button type="button" onclick="window.toggleFavorite(\'' + item.id + '\',\'' + cityId + '\')" class="touch-target inline-flex items-center px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ' + (isFav ? 'bg-amberLight text-amber border-amber' : 'bg-washi hover:bg-subtle text-sumi border-hairline') + '">' +
                        (isFav ? '★ Shortlisted' : '☆ Shortlist') +
                      '</button>' +
                      '<button type="button" onclick="window.toggleDone(\'' + item.id + '\', \'' + cityId + '\')" class="touch-target inline-flex items-center px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ' + (isDone ? 'bg-cedar text-white border-cedar' : 'bg-subtle hover:bg-hairline text-sumi border-hairline') + '">' +
                        (isDone ? 'Restore' : 'Mark visited') +
                      '</button>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              );
            });
            html.push('</div></div>');
          });

          if (totalVisibleItems === 0) {
            html.push(
              '<div class="bg-card border border-hairline rounded-2xl p-6 sm:p-8 text-center space-y-2.5">' +
                '<div class="font-serif text-xl font-bold text-sumi">No destinations in this view</div>' +
                '<button type="button" onclick="window.showGuideAll(\'' + cityId + '\')" class="touch-target mt-1 inline-flex items-center px-4 py-2 rounded-xl bg-indigo text-white text-xs font-semibold cursor-pointer">Show all</button>' +
              '</div>'
            );
          }

          container.innerHTML = html.join('');
          window.enhanceCity && window.enhanceCity(cityId, container);
        } catch (e) {}
      }

      function matchesView(item, view) {
        if (view === 'visited') return !!state.done[item.id];
        if (view === 'favorites') return !!state.favorites[item.id] && !state.done[item.id];
        return view === 'all' || !state.done[item.id];
      }
      window.guideState = {
        view: function(id){return state.views[id] || 'unvisited';},
        done: function(id){return !!state.done[id];},
        favorite: function(id){return !!state.favorites[id];},
        matches: function(item,id){return matchesView(item, state.views[id] || 'unvisited');},
        setView: function(id,view){state.views[id]=view;saveState();renderCity(id);},
        restoreAll: function(id){if(!confirm('Restore all visited destinations in '+CITIES[id].title+'?'))return; CITIES[id].sections.forEach(function(s){s.items.forEach(function(i){delete state.done[i.id];});});saveState();renderCity(id);showToast('Visited destinations restored');},
      };
      function rerenderAtPosition(id){var y=window.scrollY;renderCity(id);requestAnimationFrame(function(){window.scrollTo(0,y);});}

      // Sync radio button state with JS state (CSS handles actual panel display natively)
      function syncRadioToState(tabId) {
        try {
          if (tabId !== 'master' && !CITIES[tabId]) return;
          state.activeTab = tabId;
          saveState();
          var radio = document.getElementById('tab-radio-' + tabId);
          if (radio && !radio.checked) {
            radio.checked = true;
          }

        } catch (e) {}
      }

      window.jumpGuide = function (ev, id) {
        try {
          if (ev) ev.preventDefault();
          var el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } catch (e) {}
      };

      window.showGuideShortlist = function (cityId) {
        try {
          state.views[cityId] = 'favorites';
          saveState();
          renderCity(cityId);
          window.jumpGuide(null, cityId + '-all');
        } catch (e) {}
      };

      window.showGuideUnvisited = function (cityId) {
        try {
          state.views[cityId] = 'unvisited';
          saveState();
          renderCity(cityId);
          window.jumpGuide(null, cityId + '-all');
        } catch (e) {}
      };

      window.showGuideAll = function (cityId) {
        try {
          state.views[cityId] = 'all';
          saveState();
          renderCity(cityId);
          window.jumpGuide(null, cityId + '-all');
        } catch (e) {}
      };

      window.guideTop = function () { window.scrollTo({top:0,behavior:'smooth'}); };

      window.toggleFavorite = function (itemId, cityId) {
        try {
          if (state.favorites[itemId]) {
            delete state.favorites[itemId];
            showToast('Removed from shortlist');
          } else {
            state.favorites[itemId] = true;
            showToast('Added to shortlist');
          }
          saveState();
          if (cityId && CITIES[cityId]) rerenderAtPosition(cityId);
        } catch (e) {}
      };

      window.toggleDone = function (itemId, cityId) {
        try {
          if (state.done[itemId]) {
            delete state.done[itemId];
          } else {
            state.done[itemId] = true;
            showToast('Marked as Visited');
          }
          saveState();
          if (cityId && CITIES[cityId]) {
            rerenderAtPosition(cityId);
          }
        } catch (e) {}
      };

      window.copyCode = function (code, btnEl) {
        var succeeded = false;
        try {
          var ta = document.createElement('textarea');
          ta.value = code;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.left = '-9999px';
          document.body.appendChild(ta);
          ta.select();
          succeeded = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (e) {
          succeeded = false;
        }
        try {
          if (!succeeded && navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).catch(function () {});
          }
        } catch (e) {}
        showToast('Copied ' + code);
        try {
          if (btnEl) {
            var label = btnEl.querySelector('span:last-child');
            if (label) {
              var old = label.textContent;
              label.textContent = 'COPIED';
              setTimeout(function () {
                label.textContent = old;
              }, 1200);
            }
          }
        } catch (e) {}
      };

      function bindRadioListeners() {
        try {
          var radios = [
            { id: 'tab-radio-master', tab: 'master' },
            { id: 'tab-radio-sapporo', tab: 'sapporo' },
            { id: 'tab-radio-fukuoka', tab: 'fukuoka' },
            { id: 'tab-radio-tokyo', tab: 'tokyo' }
          ];
          radios.forEach(function (entry) {
            var el = document.getElementById(entry.id);
            if (el) {
              el.addEventListener('change', function () {
                if (el.checked) {
                  if(window.guideRemember) window.guideRemember(state.activeTab);
                  syncRadioToState(entry.tab);
                  if(window.guideRestore) window.guideRestore(entry.tab);
                }
              });
            }
          });
        } catch (e) {}
      }

      function init() {
        try {
          loadState();
          renderCity('sapporo');
          renderCity('fukuoka');
          renderCity('tokyo');
          bindRadioListeners();
          syncRadioToState(state.activeTab);
          if(window.guideRestore) window.guideRestore(state.activeTab);
        } catch (e) {}
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
      } else {
        init();
      }
    })();
  