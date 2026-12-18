/* Data Safety Hub (v0.54-R2): versioned JSON backup (including strict HY Sticky Note validation),
   transaction-safe restore with rollback, confirmed pre-restore snapshot, and 7-day reminder.
   Works offline on file:// and HTTP. */
(function (root) {
  var SCHEMA_VERSION = 3;
  var BUILD_VERSION = 'v0.54-R45.2.1';
  var MAIN_KEY = 'nclex-shift-v1';
  var SNAPSHOT_KEY = 'nclex-shift-v1-snapshot';
  var PRE_RESTORE_KEY = 'nclex-shift-v1-pre-restore';
  var HY_UI_KEY = 'nclex_shift_v054_ui';
  var DAY_MS = 86400000;

  var FALLBACK_HY_IDS = { 'HY-CV-01': 1, 'HY-NE-01': 1, 'HY-PD-01': 1, 'HY-EL-01': 1, 'HY-CV-02': 1, 'HY-EN-01': 1, 'HY-PH-01': 1, 'HY-RE-01': 1, 'HY-OB-01': 1, 'HY-EN-02': 1, 'HY-EN-03': 1, 'HY-NE-02': 1, 'HY-PH-02': 1, 'HY-NE-03': 1, 'HY-HM-01': 1, 'HY-CV-03': 1, 'HY-EN-04': 1, 'HY-HM-02': 1, 'HY-RE-02': 1, 'HY-RE-03': 1, 'HY-CV-04': 1, 'HY-CC-01': 1, 'HY-NE-04': 1, 'HY-RN-01': 1, 'HY-OB-02': 1, 'HY-PD-02': 1, 'HY-PS-01': 1, 'HY-GI-01': 1, 'HY-MS-01': 1, 'HY-SG-01': 1, 'HY-PS-02': 1, 'HY-PH-03': 1, 'HY-NE-05': 1, 'HY-EN-05': 1, 'HY-GI-02': 1, 'HY-HM-03': 1, 'HY-CV-05': 1, 'HY-RE-04': 1, 'HY-OB-03': 1, 'HY-PD-03': 1, 'HY-OB-04': 1, 'HY-PS-03': 1, 'HY-EL-02': 1, 'HY-HM-04': 1, 'HY-PH-04': 1, 'HY-NE-06': 1, 'HY-CV-06': 1, 'HY-EL-03': 1, 'HY-PD-04': 1, 'HY-OB-05': 1, 'HY-SG-02': 1, 'HY-AN-01': 1, 'HY-CV-07': 1, 'HY-SG-03': 1, 'HY-GI-03': 1, 'HY-PH-05': 1, 'HY-EN-06': 1, 'HY-IC-01': 1, 'HY-SG-04': 1, 'HY-MC-01': 1, 'HY-MC-02': 1, 'HY-IV-01': 1, 'HY-IC-02': 1, 'HY-MS-02': 1, 'HY-IV-02': 1, 'HY-GI-04': 1, 'HY-MC-03': 1, 'HY-PS-04': 1, 'HY-RE-05': 1, 'HY-IC-03': 1, 'HY-IC-04': 1, 'HY-MC-04': 1, 'HY-MS-03': 1, 'HY-GI-05': 1, 'HY-IV-03': 1, 'HY-HM-05': 1, 'HY-PS-05': 1, 'HY-PD-05': 1, 'HY-PH-06': 1, 'HY-PH-07': 1, 'HY-PH-08': 1, 'HY-RE-06': 1, 'HY-CV-08': 1, 'HY-CV-09': 1, 'HY-OB-06': 1, 'HY-OB-07': 1, 'HY-PD-06': 1, 'HY-NE-07': 1, 'HY-PS-06': 1, 'HY-MC-05': 1 , 'HY-NE-08': 1, 'HY-NE-09': 1, 'HY-SG-05': 1, 'HY-GI-06': 1, 'HY-GI-07': 1, 'HY-RN-02': 1, 'HY-PD-07': 1, 'HY-PD-08': 1, 'HY-EN-07': 1, 'HY-PH-09': 1, 'HY-PH-10': 1, 'HY-HM-06': 1 , 'HY-CC-02': 1, 'HY-RE-07': 1, 'HY-CC-03': 1, 'HY-OB-08': 1, 'HY-OB-09': 1, 'HY-PD-09': 1, 'HY-RN-03': 1, 'HY-GI-08': 1, 'HY-MS-04': 1, 'HY-PH-11': 1, 'HY-PS-07': 1, 'HY-MC-06': 1 , 'HY-IM-01': 1, 'HY-IM-02': 1, 'HY-IM-03': 1, 'HY-OB-10': 1, 'HY-OB-11': 1, 'HY-PD-10': 1, 'HY-CV-10': 1, 'HY-EN-08': 1, 'HY-GI-09': 1, 'HY-PH-12': 1, 'HY-PS-08': 1, 'HY-MC-07': 1 , 'HY-NE-10': 1, 'HY-NE-11': 1, 'HY-RE-08': 1, 'HY-OB-12': 1, 'HY-PD-11': 1, 'HY-PD-12': 1, 'HY-RN-04': 1, 'HY-GI-10': 1, 'HY-EN-09': 1, 'HY-PH-13': 1, 'HY-PS-09': 1, 'HY-MC-08': 1 , 'HY-CV-11': 1, 'HY-HM-07': 1, 'HY-CC-04': 1, 'HY-OB-13': 1, 'HY-PD-13': 1, 'HY-PD-14': 1, 'HY-MS-05': 1, 'HY-NE-12': 1, 'HY-SG-06': 1, 'HY-PH-14': 1, 'HY-PS-10': 1, 'HY-MC-09': 1 , 'HY-CC-05': 1, 'HY-RE-09': 1, 'HY-EL-04': 1, 'HY-OB-14': 1, 'HY-PD-15': 1, 'HY-PD-16': 1, 'HY-GI-11': 1, 'HY-SG-07': 1, 'HY-NE-13': 1, 'HY-PH-15': 1, 'HY-PS-11': 1, 'HY-MC-10': 1 , 'HY-CV-12': 1, 'HY-CV-13': 1, 'HY-EL-05': 1, 'HY-OB-15': 1, 'HY-PD-17': 1, 'HY-HM-08': 1, 'HY-RN-05': 1, 'HY-GI-12': 1, 'HY-NE-14': 1, 'HY-PH-16': 1, 'HY-PS-12': 1, 'HY-MC-11': 1 , 'HY-CV-14': 1, 'HY-RE-10': 1, 'HY-EL-06': 1, 'HY-OB-16': 1, 'HY-PD-18': 1, 'HY-MS-06': 1, 'HY-RN-06': 1, 'HY-GI-13': 1, 'HY-NE-15': 1, 'HY-PH-17': 1, 'HY-PS-13': 1, 'HY-MC-12': 1 , 'HY-CV-15': 1, 'HY-RE-11': 1, 'HY-HM-09': 1, 'HY-OB-17': 1, 'HY-PD-19': 1, 'HY-EN-10': 1, 'HY-RN-07': 1, 'HY-GI-14': 1, 'HY-NE-16': 1, 'HY-PH-18': 1, 'HY-PS-14': 1, 'HY-MC-13': 1 , 'HY-CV-16': 1, 'HY-RE-12': 1, 'HY-HM-10': 1, 'HY-OB-18': 1, 'HY-PD-20': 1, 'HY-EN-11': 1, 'HY-RN-08': 1, 'HY-GI-15': 1, 'HY-NE-17': 1, 'HY-PH-19': 1, 'HY-PS-15': 1, 'HY-MC-14': 1 };
  var FALLBACK_HY_REVS = {"HY-CV-01": "R18", "HY-NE-01": "R18", "HY-PD-01": "R18", "HY-EL-01": "R18", "HY-CV-02": "R18", "HY-EN-01": "R18", "HY-EN-02": "R18", "HY-EN-03": "R18", "HY-NE-02": "R18", "HY-PH-02": "R18", "HY-NE-03": "R18", "HY-HM-01": "R18", "HY-CV-03": "R18", "HY-EN-04": "R18", "HY-HM-02": "R18", "HY-RE-02": "R18", "HY-RE-03": "R18", "HY-CV-04": "R18", "HY-PH-01": "R18", "HY-RE-01": "R18", "HY-OB-01": "R18", "HY-CC-01": "R29", "HY-NE-04": "R29", "HY-RN-01": "R29", "HY-OB-02": "R29", "HY-PD-02": "R29", "HY-PS-01": "R29", "HY-GI-01": "R29", "HY-MS-01": "R29", "HY-SG-01": "R29", "HY-PS-02": "R29", "HY-PH-03": "R29", "HY-NE-05": "R29", "HY-EN-05": "R29", "HY-GI-02": "R29", "HY-HM-03": "R29", "HY-CV-05": "R29", "HY-RE-04": "R29", "HY-OB-03": "R29", "HY-PD-03": "R29", "HY-OB-04": "R29", "HY-PS-03": "R43.3", "HY-EL-02": "R29", "HY-HM-04": "R29", "HY-PH-04": "R29", "HY-NE-06": "R29", "HY-CV-06": "R29", "HY-EL-03": "R29", "HY-PD-04": "R29", "HY-OB-05": "R29", "HY-SG-02": "R29", "HY-AN-01": "R29", "HY-CV-07": "R29", "HY-SG-03": "R29", "HY-GI-03": "R29", "HY-PH-05": "R29", "HY-EN-06": "R29", "HY-IC-01": "R29", "HY-SG-04": "R29", "HY-MC-01": "R29", "HY-MC-02": "R30", "HY-IV-01": "R43", "HY-IC-02": "R30", "HY-MS-02": "R30", "HY-IV-02": "R30", "HY-GI-04": "R43", "HY-MC-03": "R30", "HY-PS-04": "R43.2", "HY-RE-05": "R30", "HY-IC-03": "R31", "HY-IC-04": "R31", "HY-MC-04": "R31", "HY-MS-03": "R31", "HY-GI-05": "R31", "HY-IV-03": "R31", "HY-HM-05": "R31", "HY-PS-05": "R31", "HY-PD-05": "R31", "HY-PH-06": "R32", "HY-PH-07": "R32", "HY-PH-08": "R43.1", "HY-RE-06": "R43", "HY-CV-08": "R32", "HY-CV-09": "R32", "HY-OB-06": "R43.1", "HY-OB-07": "R43.1", "HY-PD-06": "R43.1", "HY-NE-07": "R32", "HY-PS-06": "R32", "HY-MC-05": "R32", "HY-NE-08": "R43.3", "HY-NE-09": "R33", "HY-SG-05": "R43", "HY-GI-06": "R33", "HY-GI-07": "R33", "HY-RN-02": "R33", "HY-PD-07": "R33", "HY-PD-08": "R33", "HY-EN-07": "R33", "HY-PH-09": "R33", "HY-PH-10": "R33", "HY-HM-06": "R33", "HY-CC-02": "R43", "HY-RE-07": "R43", "HY-CC-03": "R43.1", "HY-OB-08": "R43", "HY-OB-09": "R43.4", "HY-PD-09": "R34", "HY-RN-03": "R43", "HY-GI-08": "R34", "HY-MS-04": "R43", "HY-PH-11": "R34", "HY-PS-07": "R43", "HY-MC-06": "R43", "HY-IM-01": "R35", "HY-IM-02": "R43.3", "HY-IM-03": "R35", "HY-OB-10": "R35", "HY-OB-11": "R35", "HY-PD-10": "R43.1", "HY-CV-10": "R35", "HY-EN-08": "R35", "HY-GI-09": "R35", "HY-PH-12": "R43.1", "HY-PS-08": "R43.2", "HY-MC-07": "R43", "HY-NE-10": "R43.1", "HY-NE-11": "R43.1", "HY-RE-08": "R43.1", "HY-OB-12": "R36", "HY-PD-11": "R36", "HY-PD-12": "R43", "HY-RN-04": "R43.1", "HY-GI-10": "R36", "HY-EN-09": "R36", "HY-PH-13": "R43", "HY-PS-09": "R43", "HY-MC-08": "R43", "HY-CV-11": "R43.1", "HY-HM-07": "R43.1", "HY-CC-04": "R43.1", "HY-OB-13": "R43", "HY-PD-13": "R37", "HY-PD-14": "R43.1", "HY-MS-05": "R43", "HY-NE-12": "R43", "HY-SG-06": "R37", "HY-PH-14": "R43.1", "HY-PS-10": "R43", "HY-MC-09": "R43", "HY-CC-05": "R43.3", "HY-RE-09": "R43.1", "HY-EL-04": "R38", "HY-OB-14": "R43", "HY-PD-15": "R38", "HY-PD-16": "R43.1", "HY-GI-11": "R43.1", "HY-SG-07": "R43", "HY-NE-13": "R43.2", "HY-PH-15": "R38", "HY-PS-11": "R43", "HY-MC-10": "R43", "HY-CV-12": "R43.1", "HY-CV-13": "R43.1", "HY-EL-05": "R43.1", "HY-OB-15": "R43.1", "HY-PD-17": "R43.1", "HY-HM-08": "R43.1", "HY-RN-05": "R43.1", "HY-GI-12": "R43.1", "HY-NE-14": "R43.1", "HY-PH-16": "R43", "HY-PS-12": "R43.1", "HY-MC-11": "R39", "HY-CV-14": "R43.1", "HY-RE-10": "R43.3", "HY-EL-06": "R43", "HY-OB-16": "R43.3", "HY-PD-18": "R43.5", "HY-MS-06": "R43.1", "HY-RN-06": "R43.1", "HY-GI-13": "R43.1", "HY-NE-15": "R43.1", "HY-PH-17": "R40", "HY-PS-13": "R43", "HY-MC-12": "R43", "HY-CV-15": "R43.1", "HY-RE-11": "R43.1", "HY-HM-09": "R43.1", "HY-OB-17": "R43.1", "HY-PD-19": "R43.1", "HY-EN-10": "R43.2", "HY-RN-07": "R43.3", "HY-GI-14": "R43.1", "HY-NE-16": "R43.1", "HY-PH-18": "R43.3", "HY-PS-14": "R41", "HY-MC-13": "R41", "HY-CV-16": "R43.1", "HY-RE-12": "R43.1", "HY-HM-10": "R43.1", "HY-OB-18": "R43.1", "HY-PD-20": "R43.1", "HY-EN-11": "R43.1", "HY-RN-08": "R43", "HY-GI-15": "R43.1", "HY-NE-17": "R43.1", "HY-PH-19": "R43", "HY-PS-15": "R43", "HY-MC-14": "R42"};
  function getHyRev(cid) {
    if (root && root.HY_V054 && Array.isArray(root.HY_V054.HY_CARDS)) {
      var found = root.HY_V054.HY_CARDS.find(function (c) { return c.id === cid; });
      if (found && found.contentRevision) return found.contentRevision;
    }
    return FALLBACK_HY_REVS[cid] || 'R18';
  }
  function getHyIds() {
    if (root && root.HY_V054 && Array.isArray(root.HY_V054.HY_CARDS) && root.HY_V054.HY_CARDS.length) {
      var m = {};
      for (var i = 0; i < root.HY_V054.HY_CARDS.length; i++) m[root.HY_V054.HY_CARDS[i].id] = 1;
      return m;
    }
    return FALLBACK_HY_IDS;
  }
  var HY_IDS = getHyIds();
  var VISITOR_IDS = { cardiomyocyte: 1, neuron: 1, alveolus: 1, erythrocyte: 1 };
  var THEMES = { linen: 1, sage: 1, oled: 1, slate: 1, lavender: 1 };

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function isRecord(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }

  function readHyState(storage) {
    if (!storage) return null;
    try {
      var raw = storage.getItem(HY_UI_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return isRecord(parsed) ? parsed : null;
    } catch (e) { return null; }
  }

  // R44.0: first-try and assisted keys carry the card revision they were earned on. When a card has been edited since
  // the backup, only those keys are dropped; finished rounds, misses and Fieldbook stay. Wrong-card or malformed keys
  // are left in place so validHyState still refuses a damaged file.
  function dropStaleRounds(hy) {
    if (!isRecord(hy)) return hy;
    var h = clone(hy), ids = getHyIds();
    function stale(cid, k) {
      var p = typeof k === 'string' ? k.split(':') : [];
      return p.length === 3 && p[0] === cid && /^[0-4]$/.test(p[1]) && /^R\d+(\.\d+)*$/.test(p[2]) && p[2] !== getHyRev(cid);
    }
    if (isRecord(h.arcadeStats)) Object.keys(h.arcadeStats).forEach(function (cid) {
      var s = h.arcadeStats[cid], cut = 0;
      if (!ids[cid] || !isRecord(s)) return;
      ['firstTryKeys', 'assistedKeys'].forEach(function (f) {
        if (!Array.isArray(s[f])) return;
        var n = s[f].length; s[f] = s[f].filter(function (k) { return !stale(cid, k); }); cut += n - s[f].length;
      });
      if (cut && Array.isArray(s.firstTryKeys)) s.firstTry = s.firstTryKeys.length;
    });
    if (h.arcadeSolved === true && ids[h.pinnedCardId] && stale(h.pinnedCardId, h.arcadeSolvedKey)) {
      h.arcadeSolved = false; h.arcadeSolvedKey = null; h.arcadeFeedback = null;
    }
    return h;
  }

  // R44.0: card progress lives in its own record, so it gets the same recovery copy as main progress.
  function guardHyState(storage, engine) {
    try {
      var raw = storage.getItem(HY_UI_KEY);
      if (!raw || readHyState(storage) || !engine || !engine.keepRecovery) return '';
      return engine.keepRecovery(storage, HY_UI_KEY, raw) ? 'Card progress could not be read, so it started fresh. A recovery copy was kept.' : '';
    } catch (e) { return ''; }
  }

  function validHyState(hy) {
    var ids = getHyIds();
    if (hy === null || hy === undefined) return true;
    if (!isRecord(hy)) return false;
    if (hy.theme !== undefined && !THEMES[hy.theme]) return false;
    if (hy.pinnedCardId !== undefined && !ids[hy.pinnedCardId]) return false;
    if (hy.priorityLens !== undefined && typeof hy.priorityLens !== 'boolean') return false;
    if (hy.revealRecall !== undefined && typeof hy.revealRecall !== 'boolean') return false;
    if (hy.wardOpen !== undefined && typeof hy.wardOpen !== 'boolean') return false;
    if (hy.glances !== undefined) {
      if (!isRecord(hy.glances)) return false;
      var gKeys = Object.keys(hy.glances);
      for (var i = 0; i < gKeys.length; i++) {
        var gid = gKeys[i], cnt = hy.glances[gid];
        if (!ids[gid] || typeof cnt !== 'number' || !Number.isInteger(cnt) || cnt < 0 || cnt > 5) return false;
      }
    }
    if (hy.recallRatings !== undefined) {
      if (!isRecord(hy.recallRatings)) return false;
      var rKeys = Object.keys(hy.recallRatings);
      for (var j = 0; j < rKeys.length; j++) {
        var rid = rKeys[j], arr = hy.recallRatings[rid];
        if (!ids[rid] || !Array.isArray(arr)) return false;
        for (var k = 0; k < arr.length; k++) {
          if (arr[k] !== 'needs' && arr[k] !== 'recalled') return false;
        }
      }
    }
    if (hy.fieldbook !== undefined) {
      if (!Array.isArray(hy.fieldbook)) return false;
      for (var f = 0; f < hy.fieldbook.length; f++) {
        if (!ids[hy.fieldbook[f]]) return false;
      }
    }
    if (hy.openDrawers !== undefined && !isRecord(hy.openDrawers)) return false;
    if (hy.stickyView !== undefined && hy.stickyView !== 'arcade' && hy.stickyView !== 'note') return false;
    if (hy.arcadeSolved !== undefined && typeof hy.arcadeSolved !== 'boolean') return false;
    if (hy.arcadeSolvedKey !== undefined && hy.arcadeSolvedKey !== null && typeof hy.arcadeSolvedKey !== 'string') return false;
    if (hy.arcadeSolved === true) {
      if (typeof hy.pinnedCardId !== 'string' || !ids[hy.pinnedCardId]) return false;
      var pinnedId = hy.pinnedCardId;
      if (!isRecord(hy.glances) || !Number.isInteger(hy.glances[pinnedId])) return false;
      var activeRound = hy.glances[pinnedId];
      if (activeRound < 0 || activeRound > 4) return false;
      var expRev = getHyRev(pinnedId);
      var expectedKey = pinnedId + ':' + activeRound + ':' + expRev;
      if (hy.arcadeSolvedKey !== expectedKey) return false;
    }
    if (hy.arcadeFeedback !== undefined && hy.arcadeFeedback !== null && !isRecord(hy.arcadeFeedback)) return false;
    if (hy.arcadeSeed !== undefined && (!Number.isInteger(hy.arcadeSeed) || hy.arcadeSeed < 0)) return false;
    if (hy.arcadeStats !== undefined) {
      if (!isRecord(hy.arcadeStats)) return false;
      var sKeys = Object.keys(hy.arcadeStats);
      for (var s = 0; s < sKeys.length; s++) {
        var cid = sKeys[s], stObj = hy.arcadeStats[cid];
        if (!ids[cid] || !isRecord(stObj)) return false;
        if (stObj.firstTry !== undefined && (!Number.isInteger(stObj.firstTry) || stObj.firstTry < 0 || stObj.firstTry > 5)) return false;
        if (stObj.attempts !== undefined && (!Number.isInteger(stObj.attempts) || stObj.attempts < 0)) return false;
        if (stObj.missedRounds !== undefined) {
          if (!Array.isArray(stObj.missedRounds)) return false;
          for (var mi = 0; mi < stObj.missedRounds.length; mi++) {
            if (!Number.isInteger(stObj.missedRounds[mi]) || stObj.missedRounds[mi] < 0 || stObj.missedRounds[mi] > 4) return false;
          }
        }
        var cRev = getHyRev(cid);
        var seenA = Object.create(null);
        if (stObj.assistedKeys !== undefined) {
          if (!Array.isArray(stObj.assistedKeys)) return false;
          for (var ai = 0; ai < stObj.assistedKeys.length; ai++) {
            var ak = stObj.assistedKeys[ai];
            if (typeof ak !== 'string' || seenA[ak]) return false;
            var aParts = ak.split(':');
            if (aParts.length !== 3 || aParts[0] !== cid || !/^[0-4]$/.test(aParts[1]) || aParts[2] !== cRev) return false;
            seenA[ak] = true;
          }
        }
        if (stObj.firstTryKeys !== undefined) {
          if (!Array.isArray(stObj.firstTryKeys)) return false;
          var seenK = Object.create(null);
          for (var fi = 0; fi < stObj.firstTryKeys.length; fi++) {
            var fk = stObj.firstTryKeys[fi];
            if (typeof fk !== 'string' || seenK[fk] || seenA[fk]) return false;
            var parts = fk.split(':');
            if (parts.length !== 3 || parts[0] !== cid || !/^[0-4]$/.test(parts[1]) || parts[2] !== cRev) return false;
            seenK[fk] = true;
          }
        }
      }
    }
    if (hy.wardMode !== undefined && hy.wardMode !== 'ward' && hy.wardMode !== 'systems') return false;
    if (hy.visitorMode !== undefined && hy.visitorMode !== 'auto' && hy.visitorMode !== 'manual') return false;
    if (hy.visitorId !== undefined && !VISITOR_IDS[hy.visitorId]) return false;
    if (hy.visitorSeed !== undefined && !Number.isInteger(hy.visitorSeed)) return false;
    if (hy.visitorLog !== undefined && (!Number.isInteger(hy.visitorLog) || hy.visitorLog < 0)) return false;
    if (hy.visitorCueOpen !== undefined && typeof hy.visitorCueOpen !== 'boolean') return false;
    if (hy.feedFilter !== undefined && typeof hy.feedFilter !== 'string') return false;
    if (hy.pickerOpen !== undefined && typeof hy.pickerOpen !== 'boolean') return false;
    if (hy.rescueOpen !== undefined && typeof hy.rescueOpen !== 'boolean') return false;
    if (hy.rescueReveal !== undefined && typeof hy.rescueReveal !== 'boolean') return false;
    if (hy.rescueRevealKey !== undefined && hy.rescueRevealKey !== null && typeof hy.rescueRevealKey !== 'string') return false;
    return true;
  }

  function summarize(st, hy) {
    var s = st || {};
    var pearlsKept = s.pearls && s.pearls.kept ? Object.keys(s.pearls.kept).filter(function (k) {
      return s.pearls.kept[k] && s.pearls.kept[k].days && s.pearls.kept[k].days.length;
    }).length : 0;
    var wallNotes = s.wall ? Object.keys(s.wall).length : 0;
    var filesDone = s.files ? Object.keys(s.files).filter(function (k) { return !/^or-/.test(k) && s.files[k] && s.files[k].closed; }).length : 0;
    var cardsOwned = s.cards ? Object.keys(s.cards).length : 0;
    var sprintsDone = s.sprints && Array.isArray(s.sprints.history) ? s.sprints.history.length : 0;
    var pilotOpens = s.pilotLog && Array.isArray(s.pilotLog) ? s.pilotLog.length : 0;
    var rqItems = s.recall && isRecord(s.recall.items) ? s.recall.items : {};
    var recallOpen = Object.keys(rqItems).filter(function (k) { return isRecord(rqItems[k]) && !rqItems[k].done; }).length;
    var fieldbookCount = hy && Array.isArray(hy.fieldbook) ? hy.fieldbook.length : 0;
    return {
      days: Array.isArray(s.days) ? s.days.length : 0,
      cardsOwned: cardsOwned,
      pearlsKept: pearlsKept,
      wallNotes: wallNotes,
      filesDone: filesDone,
      sprintsDone: sprintsDone,
      pilotOpens: pilotOpens,
      fieldbookCount: fieldbookCount,
      recallOpen: recallOpen
    };
  }

  function exportPayload(st, nowIso, hyState) {
    var s = clone(st || {});
    s.schemaVersion = SCHEMA_VERSION;
    var hy = hyState !== undefined ? (hyState ? clone(hyState) : null) : readHyState(root.localStorage);
    var ts = nowIso || new Date().toISOString();
    return {
      app: 'nclex-shift',
      build: BUILD_VERSION,
      schemaVersion: SCHEMA_VERSION,
      exportedAt: ts,
      summary: summarize(s, hy),
      state: s,
      hyState: hy
    };
  }

  function exportString(st, nowIso, hyState) {
    return JSON.stringify(exportPayload(st, nowIso, hyState), null, 2);
  }

  // Safely inspect raw JSON string before mutating anything.
  // Accepts wrapped v0.53/v0.54/v0.54-R1/v0.54-R2 backup objects or raw nclex-shift-v1 state objects.
  function inspectImport(rawText, engine, availableCases) {
    if (typeof rawText !== 'string' || !rawText.trim()) {
      return { ok: false, error: 'Backup file is empty.' };
    }
    var parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      return { ok: false, error: 'File is not valid JSON. Existing progress was not changed.' };
    }
    if (!isRecord(parsed)) {
      return { ok: false, error: 'Backup format is unrecognized. Existing progress was not changed.' };
    }
    var isWrapped = parsed.app === 'nclex-shift' && isRecord(parsed.state);
    var state = isWrapped ? parsed.state : parsed;
    var hyState = isWrapped && parsed.hyState !== undefined ? dropStaleRounds(parsed.hyState) : null;
    var schemaVersion = isWrapped ? (parsed.schemaVersion || state.schemaVersion || 1) : (state.schemaVersion || 1);
    if (typeof schemaVersion !== 'number' || schemaVersion > SCHEMA_VERSION) {
      return {
        ok: false,
        error: 'Backup was created by a newer schema (v' + schemaVersion + '). Update the app before restoring.'
      };
    }
    if (!validHyState(hyState)) {
      return { ok: false, error: 'Backup HY Sticky Note state is malformed. Existing progress was not changed.' };
    }
    var casesRef = availableCases || (root && Array.isArray(root.CASES) ? (root.ORIENT || []).concat(root.CASES) : null);
    try {
      if (engine && typeof engine.valid === 'function' && !engine.valid(state, casesRef)) {
        return { ok: false, error: 'Backup failed state validation. Existing progress was not changed.' };
      }
    } catch (e) {
      return { ok: false, error: 'Backup failed state validation. Existing progress was not changed.' };
    }
    var migrated;
    try {
      migrated = engine && typeof engine.migrate === 'function' ? engine.migrate(clone(state)) : clone(state);
    } catch (e) {
      return { ok: false, error: 'Backup migration failed. Existing progress was not changed.' };
    }
    // Enforce learner-only mode: persisted/imported reviewer flags cannot re-enable author workflows
    if (migrated.review && isRecord(migrated.review)) {
      migrated.review.on = false;
      migrated.review.useApproved = false;
    }
    migrated.schemaVersion = SCHEMA_VERSION;
    return {
      ok: true,
      exportedAt: isWrapped ? (parsed.exportedAt || null) : null,
      schemaVersion: schemaVersion,
      summary: summarize(migrated, hyState),
      state: migrated,
      hyState: hyState ? clone(hyState) : null
    };
  }

  // Transaction-safe restore: saves recovery snapshot first, captures prior raw records,
  // writes main + HY state, and rolls back main state if HY state write fails.
  function applyImport(storage, currentSt, inspected, engine) {
    if (!inspected || !inspected.ok || !inspected.state) {
      return { ok: false, error: 'Cannot restore an unvalidated backup.' };
    }
    if (!validHyState(inspected.hyState)) {
      return { ok: false, error: 'Backup HY Sticky Note state is malformed. Restore aborted.' };
    }
    var prevMainRaw = null;
    var prevHyRaw = null;
    if (storage) {
      try {
        prevMainRaw = storage.getItem(MAIN_KEY);
        prevHyRaw = storage.getItem(HY_UI_KEY);
      } catch (e) {
        return { ok: false, error: 'Could not read current storage before restore.' };
      }
      try {
        storage.setItem(PRE_RESTORE_KEY, JSON.stringify({
          savedAt: new Date().toISOString(),
          state: currentSt,
          hyState: readHyState(storage)
        }));
      } catch (e) {
        return { ok: false, error: 'Could not save a pre-restore recovery snapshot. Restore aborted to protect existing progress.' };
      }
    }
    var next = clone(inspected.state);
    if (next.review && isRecord(next.review)) {
      next.review.on = false;
      next.review.useApproved = false;
    }
    next.schemaVersion = SCHEMA_VERSION;

    if (storage && engine && typeof engine.save === 'function') {
      if (!engine.save(storage, next)) {
        return { ok: false, error: 'Browser blocked saving the restored progress. Existing progress was not changed.' };
      }
    }
    var cleanHy = (inspected.hyState !== null && inspected.hyState !== undefined) ? clone(inspected.hyState) : null;
    if (cleanHy) {
      cleanHy.rescueReveal = false;
      cleanHy.rescueRevealKey = null;
    }
    if (storage && cleanHy !== null) {
      try {
        storage.setItem(HY_UI_KEY, JSON.stringify(cleanHy));
      } catch (e) {
        // Roll back main state so both keys remain consistent
        try {
          if (prevMainRaw === null || prevMainRaw === undefined) {
            if (typeof storage.removeItem === 'function') storage.removeItem(MAIN_KEY);
          } else {
            storage.setItem(MAIN_KEY, prevMainRaw);
          }
          if (prevHyRaw !== null && prevHyRaw !== undefined) {
            storage.setItem(HY_UI_KEY, prevHyRaw);
          }
        } catch (rbErr) {
          return { ok: false, rolledBack: false, error: 'HY state write failed and rollback was blocked; use the pre-restore snapshot to recover.' };
        }
        return { ok: false, rolledBack: true, error: 'Browser blocked saving HY Sticky Note state. Restore was rolled back so existing progress stays intact.' };
      }
    }
    return { ok: true, state: next, hyState: cleanHy };
  }

  function saveSnapshot(storage, st, nowIso, hyState) {
    if (!storage) return { ok: false, error: 'Storage unavailable.' };
    try {
      var hy = hyState !== undefined ? hyState : readHyState(storage);
      var payload = exportPayload(st, nowIso, hy);
      storage.setItem(SNAPSHOT_KEY, JSON.stringify(payload));
      return { ok: true, savedAt: payload.exportedAt, summary: payload.summary };
    } catch (e) {
      return { ok: false, error: 'Could not save local snapshot.' };
    }
  }

  function loadSnapshot(storage, engine, availableCases) {
    if (!storage) return { ok: false, error: 'Storage unavailable.' };
    var raw;
    try { raw = storage.getItem(SNAPSHOT_KEY); } catch (e) { return { ok: false, error: 'Storage unavailable.' }; }
    if (!raw) return { ok: false, error: 'No local snapshot found.' };
    var inspected = inspectImport(raw, engine, availableCases);
    if (!inspected.ok) return inspected;
    return {
      ok: true,
      savedAt: inspected.exportedAt,
      summary: inspected.summary,
      state: inspected.state,
      hyState: inspected.hyState
    };
  }

  function restoreSnapshot(storage, currentSt, engine, availableCases) {
    var inspected = loadSnapshot(storage, engine, availableCases);
    if (!inspected.ok) return inspected;
    var applied = applyImport(storage, currentSt, inspected, engine);
    if (!applied.ok) return applied;
    applied.savedAt = inspected.savedAt;
    applied.summary = inspected.summary;
    return applied;
  }

  function snapshotInfo(storage) {
    if (!storage) return null;
    try {
      var raw = storage.getItem(SNAPSHOT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      return { savedAt: parsed.exportedAt || null, summary: parsed.summary || null };
    } catch (e) { return null; }
  }

  function needsReminder(st, nowMs) {
    var s = st || {};
    var days = Array.isArray(s.days) ? s.days.length : 0;
    if (days < 2) return false;
    var now = typeof nowMs === 'number' ? nowMs : Date.now();
    var last = s.lastBackupAt ? Date.parse(s.lastBackupAt) : 0;
    var dismissed = s.backupReminderDismissedAt ? Date.parse(s.backupReminderDismissedAt) : 0;
    if (last && (now - last) < 7 * DAY_MS) return false;
    if (dismissed && (now - dismissed) < 7 * DAY_MS) return false;
    return true;
  }

  function markExported(st, today) {
    var s = clone(st || {});
    s.backup = Object.assign({}, s.backup || {}, { lastExport: today, dismissedOn: null });
    s.schemaVersion = SCHEMA_VERSION;
    return s;
  }

  function dismissReminder(st, today) {
    var s = clone(st || {});
    s.backup = Object.assign({}, s.backup || {}, { dismissedOn: today });
    return s;
  }

  function dayNum(d) { return Math.round(Date.parse(d + 'T00:00:00Z') / DAY_MS); }

  function reminderStatus(st, today) {
    var s = st || {};
    var sum = summarize(s);
    var hasProgress = sum.days > 0 || sum.pearlsKept > 0 || sum.wallNotes > 0 || sum.filesDone > 0 || sum.sprintsDone > 0;
    var b = s.backup || {};
    var last = b.lastExport || null;
    if (!hasProgress) return { due: false, daysSince: 0, lastExport: last };
    if (b.dismissedOn === today) return { due: false, daysSince: last ? Math.max(0, dayNum(today) - dayNum(last)) : null, lastExport: last };
    if (!last) return { due: true, daysSince: null, lastExport: null };
    var diff = Math.max(0, dayNum(today) - dayNum(last));
    return { due: diff >= 7, daysSince: diff, lastExport: last };
  }

  var api = {
    SCHEMA_VERSION: SCHEMA_VERSION,
    BUILD_VERSION: BUILD_VERSION,
    SNAPSHOT_KEY: SNAPSHOT_KEY,
    PRE_RESTORE_KEY: PRE_RESTORE_KEY,
    HY_UI_KEY: HY_UI_KEY,
    validHyState: validHyState,
    dropStaleRounds: dropStaleRounds,
    guardHyState: guardHyState,
    summarize: summarize,
    exportPayload: exportPayload,
    exportString: exportString,
    inspectImport: inspectImport,
    applyImport: applyImport,
    saveSnapshot: saveSnapshot,
    loadSnapshot: loadSnapshot,
    restoreSnapshot: restoreSnapshot,
    snapshotInfo: snapshotInfo,
    needsReminder: needsReminder,
    markExported: markExported,
    dismissReminder: dismissReminder,
    reminderStatus: reminderStatus
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BACKUP = api;
})(this);
