export interface Member {
  no: string;
  name: string;
  fatherName: string;
  nrc: string;
  memberId: string;
}

export function parseCSV(csv: string): Member[] {
  const lines = csv.trim().split('\n');
  if (lines.length < 2) return [];
  
  return lines.slice(1).map(line => {
    const cols = line.split(',').map(c => c.trim().replace(/^"|"$/g, ''));
    return {
      no: cols[0] || '',
      name: cols[1] || '',
      fatherName: cols[2] || '',
      nrc: cols[3] || '',
      memberId: cols[4] || '',
    };
  }).filter(m => m.name);
}

export function searchMembers(members: Member[], query: string): Member[] {
  if (!query.trim()) return [];
  const q = query.trim().toLowerCase();
  
  // Myanmar initials extraction logic
  // "အောင်ကျော်ထွန်း" -> ["အ", "က", "ထ"]
  const getInitials = (name: string) => {
    // Simple implementation: split by whitespace if present, 
    // or just take the first characters of common Myanmar name parts
    // For "အောင်ကျော်ထွန်း", it's often written without spaces but has distinct parts
    // A better way for Myanmar names is to look for vowel/consonant boundaries
    // but a common shorthand is just taking the first character of each word if spaces exist
    // or if no spaces, it's harder.
    // However, the user specifically mentioned "အကထ" for "အောင်ကျော်ထွန်း".
    // "အ" is the first char of "အောင်"
    // "က" is the first char of "ကျော်"
    // "ထ" is the first char of "ထွန်း"
    
    // We can try to match the query against a generated "initials" string
    // A common pattern in Myanmar names is that they are made of 2-4 syllables.
    // This is a simplified approach to support the user's specific example.
    const syllables = name.split(/[\s+]/).filter(Boolean);
    if (syllables.length > 1) {
      return syllables.map(s => s.charAt(0)).join('');
    }
    
    // If no spaces, we might need a more complex syllable splitter, 
    // but let's at least support space-separated initials first or 
    // common name prefix matching.
    return name.charAt(0); 
  };

  return members.filter(m => {
    const nameLower = m.name.toLowerCase();
    const fatherLower = m.fatherName.toLowerCase();
    const nrcLower = m.nrc.toLowerCase();
    const idLower = (m.memberId || "").toLowerCase();
    const noLower = m.no.toLowerCase();

    // Direct match
    if (nameLower.includes(q) || 
        fatherLower.includes(q) || 
        nrcLower.includes(q) || 
        idLower.includes(q) || 
        noLower.includes(q)) {
      return true;
    }

    // Initials match (Custom logic for Myanmar names)
    // We'll check if the query matches the "initials" of the name
    // For "အောင်ကျော်ထွန်း", if the user types "အကထ"
    // This is often handled by checking if the name contains the characters in order
    // but that's too broad. Let's try to identify name parts.
    
    // Basic heuristic for Myanmar name parts (usually 2-4 syllables)
    // We can check if the query characters appear at the start of syllables
    // or just support the specific shorthand the user requested by 
    // checking if the query is a sequence of the first characters of syllables.
    
    // Let's implement a "startsWithSyllable" check
    if (q.length >= 2 && !q.includes(' ')) {
      // Common Myanmar characters that often start syllables
      const myanmarConsonants = "ကခဂဃငစဆဇဈညတထဒဓနပဖဗဘမယရလဝသဟဠအ";
      
      let nameIdx = 0;
      let queryIdx = 0;
      
      while (nameIdx < m.name.length && queryIdx < q.length) {
        if (m.name[nameIdx] === q[queryIdx]) {
          queryIdx++;
          // Move to next character in name
          nameIdx++;
          // Find next potential syllable start in the name
          while (nameIdx < m.name.length && !myanmarConsonants.includes(m.name[nameIdx])) {
            nameIdx++;
          }
        } else {
          // If current char doesn't match query char, look for next syllable start
          nameIdx++;
          while (nameIdx < m.name.length && !myanmarConsonants.includes(m.name[nameIdx])) {
            nameIdx++;
          }
        }
      }
      if (queryIdx === q.length) return true;
    }

    return false;
  });
}
