const deviceGroups = [
  {
    group: 'Android',
    type: 'android',
    devices: [
      { id: 'android1', name: 'Pixel 5', width: 393, height: 851, selected: true },
      { id: 'android2', name: 'Samsung Galaxy S20', width: 360, height: 800, selected: false },
      { id: 'android3', name: 'OnePlus 9', width: 412, height: 915, selected: false },
      { id: 'android4', name: 'Xiaomi Mi 11', width: 393, height: 873, selected: false },
      { id: 'android5', name: 'Samsung Galaxy Note 20', width: 412, height: 915, selected: false }
    ]
  },
  {
    group: 'iOS',
    type: 'ios',
    devices: [
      { id: 'ios1', name: 'iPhone SE', width: 375, height: 667, selected: false },
      { id: 'ios2', name: 'iPhone 12', width: 390, height: 844, selected: false },
      { id: 'ios3', name: 'iPhone 13 Pro Max', width: 428, height: 926, selected: false },
      { id: 'ios4', name: 'iPhone XR', width: 414, height: 896, selected: false },
      { id: 'ios5', name: 'iPhone 14 Pro', width: 393, height: 852, selected: false }
    ]
  },
  {
    group: 'Tablet',
    type: 'tablet',
    devices: [
      { id: 'tab1', name: 'iPad', width: 768, height: 1024, selected: false },
      { id: 'tab2', name: 'iPad Pro', width: 1024, height: 1366, selected: false }
    ]
  },
  {
    group: 'Desktop',
    type: 'desktop',
    devices: [
      { id: 'desk1', name: 'Standard Desktop', width: 1200, height: 800, selected: false },
      { id: 'desk2', name: 'Windows Laptop', width: 1366, height: 768, selected: false }
    ]
  }
];

const state = {
  url: 'https://example.com',
  devices: []
};

// Initialize state
deviceGroups.forEach(g => {
  g.devices.forEach(d => {
    d.groupType = g.type;
    d.isLandscape = false;
    state.devices.push(d);
  });
});
