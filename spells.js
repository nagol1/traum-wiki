// Comprehensive D&D 5e (2014 + Supplements) & 5.5e (2024 PHB) Spells Database (Levels 1-6)
// Format: [name, level, school, classes[], editions[], source, castingTime, range, duration, flags, summary]
// flags: "C" = Concentration, "R" = Ritual, "CR" = Both, "" = Neither

const RAW_SPELLS = [
  // ==================== LEVEL 1 ====================
  ["Absorb Elements", 1, "Abjuration", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Reaction", "Self", "1 round", "", "Captures incoming elemental energy, granting resistance to it and adding 1d6 elemental damage to your next melee attack."],
  ["Alarm", 1, "Abjuration", ["Artificer", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "30 feet", "8 hours", "R", "Sets an audible or mental ward against intrusion in a 20-foot cube."],
  ["Animal Friendship", 1, "Enchantment", ["Bard", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "24 hours", "", "Charms a beast into seeing you as a friendly companion (Wisdom save)."],
  ["Armor of Agathys", 1, "Abjuration", ["Warlock"], ["5e", "5.5e"], "PHB", "1 Bonus Action (5.5e) / 1 Action (5e)", "Self", "1 hour", "", "Grants 5 temporary HP; creatures hitting you in melee take 5 cold damage while temp HP lasts."],
  ["Arms of Hadar", 1, "Conjuration", ["Warlock"], ["5e", "5.5e"], "PHB", "1 Action", "Self (10-ft radius)", "Instantaneous", "", "Tendrils of dark energy erupt around you; creatures within 10 ft make a STR save or take 2d6 necrotic damage and lose reactions."],
  ["Bane", 1, "Enchantment", ["Bard", "Cleric", "Warlock"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Up to 3 creatures must make a CHA save or subtract 1d4 from attack rolls and saving throws."],
  ["Beast Bond", 1, "Divination", ["Druid", "Ranger"], ["5e"], "XGE", "1 Action", "Touch", "10 minutes", "C", "Establishes a telepathic link with a friendly beast, granting it advantage on attacks near you."],
  ["Bless", 1, "Enchantment", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Up to 3 creatures add 1d4 to their attack rolls and saving throws."],
  ["Burning Hands", 1, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (15-ft cone)", "Instantaneous", "", "A thin sheet of flames shoots forth; creatures in a 15-ft cone make a DEX save or take 3d6 fire damage."],
  ["Catapult", 1, "Transmutation", ["Artificer", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "Instantaneous", "", "Hurls a 1-5 lb object 90 feet; target makes a DEX save or takes 3d8 bludgeoning damage."],
  ["Cause Fear", 1, "Necromancy", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 minute", "C", "Awakens the sense of mortality in one creature, frightening it on a failed WIS save."],
  ["Ceremony", 1, "Abjuration", ["Cleric", "Paladin"], ["5e"], "XGE", "1 Hour", "Touch", "Instantaneous", "R", "Performs a religious ceremony such as Atonement, Bless Water, Coming of Age, Dedication, Funeral Rite, or Wedding."],
  ["Chaos Bolt", 1, "Evocation", ["Sorcerer"], ["5e"], "XGE", "1 Action", "120 feet", "Instantaneous", "", "Ranged spell attack dealing 2d8 + 1d6 of a random damage type; leaps to another target if the d8s match."],
  ["Charm Person", 1, "Enchantment", ["Bard", "Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "", "Charms a humanoid you can see on a failed WIS save (advantage on save if fighting you)."],
  ["Chromatic Orb", 1, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "Instantaneous", "", "Hurls a 3d8 elemental orb (acid, cold, fire, lightning, poison, or thunder); in 5.5e can bounce on matching dice."],
  ["Color Spray", 1, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (15-ft cone)", "Instantaneous", "", "Dazzling array of flashing light blinds creatures in a 15-ft cone (CON save in 5.5e; 6d10 HP pool in 5e)."],
  ["Command", 1, "Enchantment", ["Bard", "Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 round", "", "Speak a one-word command (Approach, Drop, Flee, Grovel, Halt); target obeys on a failed WIS save."],
  ["Compelled Duel", 1, "Enchantment", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "30 feet", "1 minute", "C", "Forces a creature into a duel on a failed WIS save, giving it disadvantage to attack others and restricting movement away."],
  ["Comprehend Languages", 1, "Divination", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "R", "Understand the literal meaning of any spoken or written language you hear or touch."],
  ["Create or Destroy Water", 1, "Transmutation", ["Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "Instantaneous", "", "Creates or destroys up to 10 gallons of clean water or fog in a 30-ft cube."],
  ["Cure Wounds", 1, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "A creature you touch regains HP equal to 2d8 + spellcasting modifier (5.5e) or 1d8 + mod (5e)."],
  ["Detect Evil and Good", 1, "Divination", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "C", "Sense aberrations, celestials, elementals, fey, fiends, or undead within 30 feet, plus consecrated/desecrated places."],
  ["Detect Magic", 1, "Divination", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "CR", "Sense the presence and school of magic within 30 feet of you."],
  ["Detect Poison and Disease", 1, "Divination", ["Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "CR", "Sense the presence and location of poisons, poisonous creatures, and magical contagions within 30 feet."],
  ["Disguise Self", 1, "Illusion", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "", "Magically alter your appearance, clothing, armor, and weapons via an optical illusion."],
  ["Dissonant Whispers", 1, "Enchantment", ["Bard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "Whisper a discordant melody; target takes 3d6 psychic damage and must use its reaction to move away on a failed WIS save."],
  ["Distort Value", 1, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "AI", "1 Minute", "Touch", "8 hours", "", "Doubles or halves the perceived value of a small object via illusion."],
  ["Divine Favor", 1, "Transmutation", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "", "Your weapon attacks deal an extra 1d4 radiant damage on a hit (no concentration in 5.5e)."],
  ["Divine Smite", 1, "Evocation", ["Paladin"], ["5.5e"], "PHB 2024", "1 Bonus Action", "Self", "Instantaneous", "", "Immediately after hitting with a melee weapon or Unarmed Strike, deal an extra 2d8 radiant damage (+1d8 vs Undead/Fiends)."],
  ["Earth Tremor", 1, "Evocation", ["Bard", "Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "10 feet", "Instantaneous", "", "Strikes the ground, causing 1d6 bludgeoning damage, knocking creatures prone on a failed DEX save, and creating difficult terrain."],
  ["Ensnaring Strike", 1, "Conjuration", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "C", "Thorny vines restrain the target of your weapon hit (STR save) and deal 1d6 piercing damage at the start of each of its turns."],
  ["Entangle", 1, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "1 minute", "C", "Grasping weeds and vines sprout in a 20-ft square, turning it into difficult terrain and restraining creatures on a failed STR save."],
  ["Expeditious Retreat", 1, "Transmutation", ["Artificer", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "10 minutes", "C", "Allows you to take the Dash action as a bonus action on each of your turns."],
  ["Faerie Fire", 1, "Evocation", ["Artificer", "Bard", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Outlines creatures in a 20-ft cube in light (DEX save), preventing invisibility and granting advantage on attacks against them."],
  ["False Life", 1, "Necromancy", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "Instantaneous (5.5e) / 1 hour (5e)", "", "Bolsters you with necromantic facsimile of life, granting 2d4 + 4 temporary HP (5.5e) or 1d4 + 4 (5e)."],
  ["Feather Fall", 1, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Reaction", "60 feet", "1 minute", "", "Slows the descent of up to 5 falling creatures to 60 feet per round, preventing fall damage."],
  ["Find Familiar", 1, "Conjuration", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Hour", "10 feet", "Instantaneous", "R", "Summons a spirit in animal form to serve as your familiar, able to deliver touch spells and share senses."],
  ["Floating Disk", 1, "Conjuration", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "R", "Creates a horizontal plane of force that floats 3 feet above the ground and holds up to 500 pounds."],
  ["Fog Cloud", 1, "Conjuration", ["Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 hour", "C", "Creates a 20-foot-radius sphere of fog that heavily obscures the area."],
  ["Frost Fingers", 1, "Evocation", ["Wizard"], ["5e"], "IDRotF", "1 Action", "Self (15-ft cone)", "Instantaneous", "", "Freezing cold blasts in a 15-ft cone, dealing 2d8 cold damage on a failed CON save."],
  ["Gift of Alacrity", 1, "Divination", ["Wizard"], ["5e"], "EGW", "1 Minute", "Touch", "8 hours", "", "Touch a willing creature to add 1d8 to its initiative rolls for 8 hours."],
  ["Goodberry", 1, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "24 hours", "", "Creates up to 10 magical berries; each restores 1 HP and provides a full day of nourishment."],
  ["Grease", 1, "Conjuration", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "", "Covers a 10-foot square in slick grease, creating difficult terrain and knocking creatures prone on a failed DEX save."],
  ["Guiding Bolt", 1, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 round", "", "A flash of light streaks toward a creature, dealing 4d6 radiant damage on a hit and granting advantage on the next attack against it."],
  ["Hail of Thorns", 1, "Conjuration", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "Instantaneous (5.5e) / 1 min (5e)", "", "Creates a rain of thorns around your ranged weapon target; creatures within 5 ft take 1d10 piercing damage (DEX save)."],
  ["Healing Word", 1, "Abjuration", ["Bard", "Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "60 feet", "Instantaneous", "", "A creature of your choice within range regains HP equal to 2d4 + spellcasting modifier (5.5e) or 1d4 + mod (5e)."],
  ["Hellish Rebuke", 1, "Evocation", ["Warlock"], ["5e", "5.5e"], "PHB", "1 Reaction", "60 feet", "Instantaneous", "", "Point your finger at the creature that damaged you, surrounding it in hellfire for 2d10 fire damage (DEX save for half)."],
  ["Heroism", 1, "Enchantment", ["Bard", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 minute", "C", "A willing creature becomes immune to the Frightened condition and gains temp HP equal to your spellcasting modifier each turn."],
  ["Hex", 1, "Enchantment", ["Warlock"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "90 feet", "1 hour", "C", "Deal an extra 1d6 necrotic damage whenever you hit the cursed target, and give it disadvantage on ability checks with one ability."],
  ["Hunter's Mark", 1, "Divination", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "90 feet", "1 hour", "C", "Marks a quarry; deal an extra 1d6 force (5.5e) or weapon (5e) damage on hit and gain advantage on tracking/locating it."],
  ["Ice Knife", 1, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "60 feet", "Instantaneous", "", "Fling a shard of ice for 1d10 piercing damage on hit, which then explodes for 2d6 cold damage in a 5-ft radius (DEX save)."],
  ["Identify", 1, "Divination", ["Artificer", "Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Touch", "Instantaneous", "R", "Learn the magical properties, attunement requirements, charges, and active spells on an object or creature."],
  ["Illusory Script", 1, "Illusion", ["Bard", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Touch", "10 days", "R", "Write a message that appears normal to designated readers and unintelligible or different to everyone else."],
  ["Inflict Wounds", 1, "Necromancy", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "Channel necrotic energy by touch: 2d10 necrotic damage on CON save (5.5e) or 3d10 on melee spell attack (5e)."],
  ["Jim's Magic Missile", 1, "Evocation", ["Wizard"], ["5e"], "AI", "1 Action", "120 feet", "Instantaneous", "", "Fires 3 darts via ranged attack rolls (2d4 force each, 5d4 on crit), but backfires if any roll a natural 1."],
  ["Jump", 1, "Transmutation", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Bonus Action (5.5e) / 1 Action (5e)", "Touch", "1 minute", "", "Grants a creature a 30-foot jump for 10 feet of movement (5.5e) or triples jump distance (5e)."],
  ["Longstrider", 1, "Transmutation", ["Artificer", "Bard", "Druid", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "Increases a touched creature's speed by 10 feet until the spell ends."],
  ["Mage Armor", 1, "Abjuration", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "8 hours", "", "Surrounds an unarmored creature with protective magical force, setting its base AC to 13 + DEX modifier."],
  ["Magic Missile", 1, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Instantaneous", "", "Creates three glowing darts of magical force that automatically hit their targets for 1d4 + 1 force damage each."],
  ["Magnify Gravity", 1, "Transmutation", ["Wizard"], ["5e"], "EGW", "1 Action", "60 feet", "1 round", "", "Increases gravity in a 10-ft sphere; creatures take 2d8 force damage and have speed halved on a failed CON save."],
  ["Protection from Evil and Good", 1, "Abjuration", ["Cleric", "Druid", "Paladin", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "10 minutes", "C", "Protects a creature against aberrations, celestials, elementals, fey, fiends, and undead (disadvantage on attacks, immunity to charm/fear/possession)."],
  ["Purify Food and Drink", 1, "Transmutation", ["Artificer", "Cleric", "Druid", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "10 feet", "Instantaneous", "R", "Renders all nonmagical food and drink within a 5-foot-radius sphere free of poison and rot."],
  ["Ray of Sickness", 1, "Necromancy", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "A greenish ray deals 2d8 poison damage on a ranged spell attack hit and poisons the target until the end of your next turn."],
  ["Sanctuary", 1, "Abjuration", ["Artificer", "Cleric"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "30 feet", "1 minute", "", "Wards a creature; any attacker targeting it must first succeed on a WIS save or choose a new target. Ends if the warded creature attacks/casts."],
  ["Searing Smite", 1, "Evocation", ["Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "", "Your hit deals an extra 1d6 fire damage and ignites the target for 1d6 fire damage each turn until it passes a CON save."],
  ["Shield", 1, "Abjuration", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Reaction", "Self", "1 round", "", "An invisible barrier of magical force grants +5 AC until the start of your next turn and blocks Magic Missile."],
  ["Shield of Faith", 1, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "60 feet", "10 minutes", "C", "A shimmering field surrounds a creature of your choice within range, granting it a +2 bonus to AC."],
  ["Silent Image", 1, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes", "C", "Creates the visual image of an object, creature, or phenomenon no larger than a 15-foot cube."],
  ["Silvery Barbs", 1, "Enchantment", ["Bard", "Sorcerer", "Wizard"], ["5e"], "SCC", "1 Reaction", "60 feet", "Instantaneous", "", "Forces a creature that just succeeded on an attack, check, or save to reroll and take the lower result, granting an ally advantage."],
  ["Sleep", 1, "Enchantment", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Sends creatures into magical slumber (5-ft sphere WIS save into Incapacitated/Unconscious in 5.5e; 5d8 HP pool in 5e)."],
  ["Snare", 1, "Abjuration", ["Artificer", "Druid", "Ranger", "Wizard"], ["5e"], "XGE", "1 Minute", "Touch", "8 hours", "", "Creates a hidden magical rope trap on the ground that hoists a creature upside down and restrains it on a failed DEX save."],
  ["Speak with Animals", 1, "Divination", ["Bard", "Druid", "Ranger", "Warlock"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "R", "Gain the ability to comprehend and verbally communicate with beasts for the duration."],
  ["Tasha's Caustic Brew", 1, "Evocation", ["Artificer", "Sorcerer", "Wizard"], ["5e"], "TCE", "1 Action", "Self (30-ft line)", "1 minute", "C", "A stream of acid coats creatures in a 30-ft line (DEX save), dealing 2d4 acid damage at the start of each of their turns until scraped off."],
  ["Tasha's Hideous Laughter", 1, "Enchantment", ["Bard", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Target perceives everything as hilariously funny and falls prone and incapacitated on a failed WIS save."],
  ["Thunderous Smite", 1, "Evocation", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "Instantaneous (5.5e) / 1 min (5e)", "", "Your melee hit rings with thunder audible 300 ft away, dealing +2d6 thunder damage and pushing/knocking the target prone (STR save)."],
  ["Thunderwave", 1, "Evocation", ["Bard", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (15-ft cube)", "Instantaneous", "", "A wave of thunderous force sweeps out; creatures in a 15-ft cube take 2d8 thunder damage and are pushed 10 feet on a failed CON save."],
  ["Unseen Servant", 1, "Conjuration", ["Bard", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 hour", "R", "Creates an invisible, mindless, shapeless force that performs simple tasks at your command."],
  ["Witch Bolt", 1, "Evocation", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "A beam of crackling blue energy deals 2d12 (5.5e) / 1d12 (5e) lightning damage and arcs for 1d12 automatic lightning damage each round as a bonus action (5.5e) / action (5e)."],
  ["Wrathful Smite", 1, "Necromancy", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "", "Your strike deals +1d6 necrotic/psychic damage and frightens the target on a failed WIS save."],
  ["Zephyr Strike", 1, "Transmutation", ["Ranger"], ["5e"], "XGE", "1 Bonus Action", "Self", "1 minute", "C", "Move like the wind without provoking opportunity attacks; once during the spell, gain advantage on a weapon attack, +1d8 force damage, and +30 ft speed."],

  // ==================== LEVEL 2 ====================
  ["Aganazzar's Scorcher", 2, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "30 feet", "Instantaneous", "", "A jet of roaring flame 30 ft long and 5 ft wide deals 3d8 fire damage on a failed DEX save."],
  ["Aid", 2, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "8 hours", "", "Bolsters up to 3 allies with toughness and resolve, increasing both their HP maximum and current HP by 5."],
  ["Air Bubble", 2, "Conjuration", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e"], "AAG", "1 Action", "60 feet", "24 hours", "", "Creates a spectral globe of fresh air around the head of up to two willing creatures."],
  ["Alter Self", 2, "Transmutation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "C", "Assume a new form: Aquatic Adaptation, Change Appearance, or Natural Weapons (1d6 + spellcasting mod)."],
  ["Animal Messenger", 2, "Enchantment", ["Bard", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "24 hours", "R", "Use a Tiny beast to deliver a 25-word spoken message to a specified location and recipient."],
  ["Arcane Lock", 2, "Abjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Until dispelled", "", "Magically locks a closed door, window, gate, or chest, increasing the DC to break or pick it by 10."],
  ["Arcane Vigor", 2, "Abjuration", ["Sorcerer", "Wizard"], ["5.5e"], "PHB 2024", "1 Bonus Action", "Self", "Instantaneous", "", "Tap into your life force to heal yourself: roll one or two of your unexpended Hit Point Dice and regain that total + your spellcasting modifier."],
  ["Augury", 2, "Divination", ["Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "Instantaneous", "R", "Receive an omen (Weal, Woe, Weal and Woe, or Indifference) regarding the results of a planned course of action within 30 minutes."],
  ["Barkskin", 2, "Transmutation", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action (5.5e) / 1 Action (5e)", "Touch", "1 hour", "", "Target's skin assumes a bark-like appearance, setting its AC to a minimum of 17 (5.5e, no concentration) or 16 (5e)."],
  ["Beast Sense", 2, "Divination", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "CR", "Perceive through a willing beast's senses, seeing and hearing what it does."],
  ["Blindness/Deafness", 2, "Transmutation", ["Bard", "Cleric", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "", "Blinds or deafens one foe on a failed CON save; target repeats the save at the end of each of its turns."],
  ["Blur", 2, "Illusion", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Your body becomes blurred and shifting, imposing disadvantage on all attack rolls against you unless the attacker doesn't rely on sight."],
  ["Borrowed Knowledge", 2, "Divination", ["Bard", "Cleric", "Warlock", "Wizard"], ["5e"], "SCC", "1 Action", "Self", "1 hour", "", "Draw on knowledge from spirits of the past to gain proficiency in one skill of your choice for 1 hour."],
  ["Calm Emotions", 2, "Enchantment", ["Bard", "Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Suppresses charmed/frightened conditions or makes hostile creatures indifferent in a 20-foot-radius sphere (CHA save)."],
  ["Cloud of Daggers", 2, "Conjuration", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Fills a 5-foot cube with spinning daggers dealing 4d4 slashing damage automatically; can be teleported 30 ft in 5.5e."],
  ["Continual Flame", 2, "Evocation", ["Artificer", "Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Until dispelled", "", "A permanent, heatless flame springs forth from an object you touch, shedding light like a torch."],
  ["Cordon of Arrows", 2, "Transmutation", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "5 feet", "8 hours", "", "Plants 4 pieces of ammunition in the ground that fly at enemies entering within 30 feet for 1d6 piercing damage (DEX save)."],
  ["Crown of Madness", 2, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Charms a humanoid with a twisted crown of jagged iron (WIS save), forcing it to melee attack a target of your choice."],
  ["Darkness", 2, "Evocation", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes", "C", "Magical darkness spreads to fill a 15-foot-radius sphere, blocking even darkvision."],
  ["Darkvision", 2, "Transmutation", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "8 hours", "", "Grants a willing creature darkvision out to 150 feet (5.5e) or 60 feet (5e)."],
  ["Detect Thoughts", 2, "Divination", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Read the surface thoughts of creatures within 30 feet, and probe deeper on a failed WIS save."],
  ["Dragon's Breath", 2, "Transmutation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Bonus Action", "Touch", "1 minute", "C", "Grants a touched creature the ability to exhale a 15-ft cone of elemental energy for 3d6 damage (DEX save)."],
  ["Dust Devil", 2, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 minute", "C", "Creates a 5-foot cube elemental whirlwind that deals 1d8 bludgeoning damage and pushes adjacent creatures 10 feet (STR save)."],
  ["Earthbind", 2, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "300 feet", "1 minute", "C", "Yellow strips of magical energy pull a flying creature safely to the ground and reduce its fly speed to 0 (STR save)."],
  ["Enhance Ability", 2, "Transmutation", ["Artificer", "Bard", "Cleric", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "Bestows a magical enhancement on a creature, granting advantage on ability checks with one chosen ability score."],
  ["Enlarge/Reduce", 2, "Transmutation", ["Artificer", "Bard", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Doubles or halves a creature's or object's size, granting advantage/disadvantage on STR checks and +/-1d4 weapon damage."],
  ["Enthrall", 2, "Enchantment", ["Bard", "Warlock"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Distracts creatures of your choice within range, imposing -10 to Passive Perception / disadvantage on Perception checks to notice others."],
  ["Find Steed", 2, "Conjuration", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Action (5.5e) / 10 Min (5e)", "30 feet", "Instantaneous", "", "Summons an otherworldly steed (Celestial, Fey, or Fiend) that fights alongside you and has a special bonus action ability."],
  ["Find Traps", 2, "Divination", ["Cleric", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Instantaneous", "", "Senses the presence and general nature of any trap within range that is within line of sight."],
  ["Flame Blade", 2, "Evocation", ["Druid", "Sorcerer"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "10 minutes", "C", "Evokes a fiery blade in your free hand; melee spell attacks deal 3d6 + spellcasting mod (5.5e) or 3d6 (5e) fire damage."],
  ["Flaming Sphere", 2, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Creates a 5-foot-diameter sphere of fire that can be rammed into enemies as a bonus action for 2d6 fire damage (DEX save)."],
  ["Flock of Familiars", 2, "Conjuration", ["Warlock", "Wizard"], ["5e"], "LLK", "1 Minute", "Touch", "1 hour", "C", "Temporarily summons three familiars of your choice for 1 hour."],
  ["Fortune's Favor", 2, "Divination", ["Wizard"], ["5e"], "EGW", "1 Minute", "60 feet", "1 hour", "", "Imparts latent luck to a creature, allowing it to roll an extra d20 once on an attack roll, ability check, save, or enemy attack."],
  ["Gentle Repose", 2, "Necromancy", ["Cleric", "Paladin", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "10 days", "R", "Protects a corpse from decay and prevents it from becoming undead, extending the time limit for raising it from the dead."],
  ["Gift of Gab", 2, "Enchantment", ["Bard", "Wizard"], ["5e"], "AI", "1 Reaction", "Self", "Instantaneous", "", "Reshapes the memories of listeners within 5 feet, replacing what you just said with new words."],
  ["Gust of Wind", 2, "Evocation", ["Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (60-ft line)", "1 minute", "C", "A line of strong wind 60 feet long blasts from you, pushing creatures 15 feet back on a failed STR save and dispersing gas."],
  ["Healing Spirit", 2, "Conjuration", ["Druid", "Ranger"], ["5e"], "XGE", "1 Bonus Action", "60 feet", "1 minute", "C", "Calls forth a nature spirit in a 5-ft cube that heals allies entering or starting their turn in the space for 1d6 HP."],
  ["Heat Metal", 2, "Transmutation", ["Artificer", "Bard", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Causes a manufactured metal object to glow red-hot, dealing 2d8 fire damage and imposing disadvantage on attacks/checks if held."],
  ["Hold Person", 2, "Enchantment", ["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Paralyzes a humanoid you can see within range on a failed WIS save; target repeats the save at the end of each of its turns."],
  ["Immovable Object", 2, "Transmutation", ["Wizard"], ["5e"], "EGW", "1 Action", "Touch", "1 hour", "", "Touches an object weighing no more than 10 pounds and magically fixes it in place, supporting up to 4,000 pounds."],
  ["Invisibility", 2, "Illusion", ["Artificer", "Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "A creature you touch becomes invisible until the spell ends or until it attacks or casts a spell."],
  ["Kinetic Jaunt", 2, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e"], "SCC", "1 Bonus Action", "Self", "1 minute", "C", "Grants +10 ft speed, ignores opportunity attacks, and lets you move through other creatures' spaces."],
  ["Knock", 2, "Transmutation", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "Instantly unlocks or unbars a locked door, chest, manacles, or suppresses Arcane Lock for 10 minutes with a loud knock."],
  ["Lesser Restoration", 2, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action (5.5e) / 1 Action (5e)", "Touch", "Instantaneous", "", "Touch a creature and end one condition on it: Blinded, Deafened, Paralyzed, or Poisoned."],
  ["Levitate", 2, "Transmutation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes", "C", "One creature or loose object up to 500 pounds rises vertically up to 20 feet and remains suspended there (CON save for unwilling)."],
  ["Locate Animals or Plants", 2, "Divination", ["Bard", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "Instantaneous", "R", "Name a specific kind of beast or plant to learn the direction and distance to the closest one within 5 miles."],
  ["Locate Object", 2, "Divination", ["Bard", "Cleric", "Druid", "Paladin", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "C", "Sense the direction to a familiar or specific type of object within 1,000 feet of you."],
  ["Magic Mouth", 2, "Illusion", ["Artificer", "Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "30 feet", "Until dispelled", "R", "Implants a message within an object that is spoken by a magical mouth when a specified trigger condition occurs."],
  ["Magic Weapon", 2, "Transmutation", ["Artificer", "Paladin", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Touch", "1 hour", "", "Turns a nonmagical weapon into a +1 magic weapon for 1 hour (no concentration in 5.5e)."],
  ["Maximilian's Earthen Grasp", 2, "Transmutation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "30 feet", "1 minute", "C", "A Medium hand made from compacted soil rises and restrains a creature on a failed STR save, dealing 2d6 bludgeoning damage."],
  ["Melf's Acid Arrow", 2, "Evocation", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "Instantaneous", "", "A shimmering green arrow deals 4d4 acid damage on a hit and 2d4 acid damage at the end of the target's next turn."],
  ["Mind Spike", 2, "Divination", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "120 feet", "1 hour", "C", "Deals 3d8 psychic damage on a failed WIS save and lets you always know the target's location while concentrating."],
  ["Mirror Image", 2, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "", "Three illusory duplicates of yourself appear in your space, intercepting attacks that would hit you."],
  ["Misty Step", 2, "Conjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "Instantaneous", "", "Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space that you can see."],
  ["Moonbeam", 2, "Evocation", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "A silvery beam of pale light shines down in a 5-ft-radius, 40-ft-high cylinder, dealing 2d10 radiant damage (CON save) and reverting shapechangers."],
  ["Nathair's Mischief", 2, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e"], "FTD", "1 Action", "60 feet", "1 minute", "C", "Fills a 20-foot cube with fey and draconic magic, rolling on a table of chaotic effects (charm, blind, laugh, or difficult terrain)."],
  ["Nystul's Magic Aura", 2, "Illusion", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "24 hours", "", "Places an illusion on a creature or object to mask or falsify its magical aura and creature type to divination spells."],
  ["Pass without Trace", 2, "Abjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "C", "A veil of shadows and silence radiates from you, granting you and allies within 30 feet a +10 bonus to Stealth checks."],
  ["Phantasmal Force", 2, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Crafts an illusion rooted in the mind of a creature (INT save) that deals 2d8 (5.5e) / 1d6 (5e) psychic damage each turn."],
  ["Prayer of Healing", 2, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "10 Minutes", "30 feet", "Instantaneous", "", "Up to 5 creatures gain the benefit of a Short Rest and regain 2d8 + spellcasting mod HP (5.5e) or heal 2d8 + mod (5e)."],
  ["Protection from Poison", 2, "Abjuration", ["Artificer", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "Neutralizes one poison affecting a touched creature and grants it advantage on saves against poison and resistance to poison damage."],
  ["Pyrotechnics", 2, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "Instantaneous", "", "Extinguishes a nonmagical flame to create either blinding fireworks (CON save) or heavily obscuring thick smoke."],
  ["Ray of Enfeeblement", 2, "Necromancy", ["Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "A black beam saps a target's strength (CON save in 5.5e / attack in 5e), imposing disadvantage on STR checks/saves and reducing weapon damage."],
  ["Rime's Binding Ice", 2, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "FTD", "1 Action", "Self (30-ft cone)", "Instantaneous", "", "A burst of cold energy deals 3d8 cold damage in a 30-ft cone and reduces failed CON save targets' speed to 0 until ice is broken."],
  ["Rope Trick", 2, "Transmutation", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "A rope up to 60 feet long rises into the air and opens an invisible entrance to an extradimensional space holding up to 8 creatures."],
  ["Scorching Ray", 2, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Instantaneous", "", "Creates three rays of fire and hurls them at targets within range; make a ranged spell attack for each ray (2d6 fire damage each)."],
  ["See Invisibility", 2, "Divination", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "", "For the duration, you see invisible creatures and objects as if they were visible, and you can see into the Ethereal Plane."],
  ["Shadow Blade", 2, "Illusion", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Bonus Action", "Self", "1 minute", "C", "Weaves threads of solidified gloom into a finesse, light, thrown simple sword dealing 2d8 psychic damage with advantage in dim light/darkness."],
  ["Shatter", 2, "Evocation", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "A sudden loud ringing noise erupts in a 10-foot-radius sphere, dealing 3d8 thunder damage (CON save for half; disadvantage for inorganic)."],
  ["Shining Smite", 2, "Transmutation", ["Paladin"], ["5.5e"], "PHB 2024", "1 Bonus Action", "Self", "1 minute", "C", "Your melee hit deals an extra 2d6 radiant damage, sheds bright light, prevents invisibility, and grants advantage on attacks against the target."],
  ["Silence", 2, "Illusion", ["Bard", "Cleric", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "CR", "No sound can be created within or pass through a 20-foot-radius sphere, granting immunity to thunder damage and blocking verbal spellcasting."],
  ["Skywrite", 2, "Transmutation", ["Artificer", "Bard", "Druid", "Wizard"], ["5e"], "XGE", "1 Action", "Sight", "1 hour", "CR", "Causes up to ten words to form in a part of the sky you can see, made of clouds."],
  ["Snilloc's Snowball Swarm", 2, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "Instantaneous", "", "A flurry of magic snowballs erupts in a 5-foot-radius sphere, dealing 3d6 cold damage on a failed DEX save."],
  ["Spider Climb", 2, "Transmutation", ["Artificer", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "Grants a willing creature the ability to move up, down, and across vertical surfaces and upside down along ceilings, leaving its hands free."],
  ["Spike Growth", 2, "Transmutation", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "10 minutes", "C", "The ground in a 20-foot radius twists into hard spikes and thorns; difficult terrain that deals 2d4 piercing damage for every 5 feet traveled."],
  ["Spiritual Weapon", 2, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "60 feet", "1 minute", "C (5.5e)", "Creates a floating, spectral weapon that makes a melee spell attack for 1d8 + spellcasting modifier force damage as a bonus action."],
  ["Spray of Cards", 2, "Conjuration", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "BMT", "1 Action", "Self (15-ft cone)", "Instantaneous", "", "Sprays spectral cards in a 15-ft cone dealing 2d10 force damage and blinding targets until the end of their next turn (DEX save)."],
  ["Suggestion", 2, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "8 hours", "C", "Suggest a course of activity (up to 25 words) to a creature that can hear and understand you; it pursues the course on a failed WIS save."],
  ["Summon Beast", 2, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth a bestial spirit (Air, Land, or Water) that manifests in an unoccupied space and acts as your ally in combat."],
  ["Tasha's Mind Whip", 2, "Enchantment", ["Sorcerer", "Wizard"], ["5e"], "TCE", "1 Action", "90 feet", "1 round", "", "Psychically lashes a target for 3d6 psychic damage on a failed INT save; it loses reactions and can only move, action, or bonus action on its next turn."],
  ["Vortex Warp", 2, "Conjuration", ["Artificer", "Sorcerer", "Wizard"], ["5e"], "SCC", "1 Action", "90 feet", "Instantaneous", "", "Twists space around another creature within range, teleporting it to another unoccupied space within range (CON save if unwilling)."],
  ["Warding Bond", 2, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "Wards a willing creature within 60 ft, granting +1 to AC and saves and resistance to all damage, while you take the same damage it takes."],
  ["Warding Wind", 2, "Evocation", ["Bard", "Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "A strong wind (20 mph) blows around you in a 10-foot radius, deafening you/others, extinguishing flames, and imposing disadvantage on ranged attacks."],
  ["Warp Sense", 2, "Divination", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "PBTSO", "1 Action", "Self", "1 minute", "C", "Detects portals within 30 feet and gives you advantage on saves against teleportation effects."],
  ["Web", 2, "Conjuration", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 hour", "C", "Conjures a mass of thick, sticky webbing in a 20-foot cube; difficult terrain that restrains creatures on a failed DEX save and is flammable."],
  ["Wither and Bloom", 2, "Necromancy", ["Druid", "Sorcerer", "Wizard"], ["5e"], "SCC", "1 Action", "60 feet", "Instantaneous", "", "Deals 2d6 necrotic damage to enemies in a 10-ft sphere (CON save) and lets one ally in the area spend a Hit Die + your spellcasting mod to heal."],
  ["Wristpocket", 2, "Conjuration", ["Wizard"], ["5e"], "EGW", "1 Action", "Self", "1 hour", "CR", "Flicks your wrist to store or retrieve a single handheld object weighing up to 5 pounds in a pocket dimension."],
  ["Zone of Truth", 2, "Enchantment", ["Bard", "Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes", "", "Creates a magical zone in a 15-foot-radius sphere where creatures that fail a CHA save cannot speak a deliberate lie."],

  // ==================== LEVEL 3 ====================
  ["Animate Dead", 3, "Necromancy", ["Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "10 feet", "Instantaneous", "", "Imbues a pile of bones or corpse of a Medium or Small humanoid with foul mimicry of life, raising it as a Skeleton or Zombie under your control."],
  ["Antagonize", 3, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "BMT", "1 Action", "30 feet", "Instantaneous", "", "Whispers magical words that deal 4d4 psychic damage on a failed WIS save and force the target to immediately use its reaction to melee attack another creature."],
  ["Ashardalon's Stride", 3, "Transmutation", ["Artificer", "Ranger", "Sorcerer", "Wizard"], ["5e"], "FTD", "1 Bonus Action", "Self", "1 minute", "C", "Billowing flames erupt from your feet, granting +20 ft speed, immunity to opportunity attacks, and 1d6 fire damage to creatures you pass within 5 ft of."],
  ["Aura of Vitality", 3, "Abjuration", ["Cleric", "Druid", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "1 minute", "C", "Life-giving energy radiates from you in a 30-ft aura; as a bonus action (or start of turn in 5.5e), heal one creature in the aura for 2d6 HP."],
  ["Beacon of Hope", 3, "Abjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Bestows hope and vitality on chosen creatures: advantage on WIS saves and death saves, and maximizes HP regained from any healing."],
  ["Bestow Curse", 3, "Necromancy", ["Bard", "Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 minute", "C", "Touch a creature to place a debilitating curse on it (WIS save): disadvantage on checks/saves, disadvantage on attacks against you, wasted turns, or +1d8 necrotic damage."],
  ["Blinding Smite", 3, "Evocation", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "", "Your melee hit flares with bright light, dealing an extra 3d8 radiant damage and blinding the target until it passes a CON save."],
  ["Blink", 3, "Transmutation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "", "Roll a d20 at the end of each of your turns; on an 11 or higher, you vanish into the Ethereal Plane until the start of your next turn."],
  ["Call Lightning", 3, "Conjuration", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "A storm cloud forms overhead; each turn as an action you can call down a bolt of lightning dealing 3d10 lightning damage in a 5-ft radius (DEX save)."],
  ["Catnap", 3, "Enchantment", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "30 feet", "10 minutes", "", "Up to 3 willing creatures fall unconscious for 10 minutes and gain the full benefits of a short rest."],
  ["Clairvoyance", 3, "Divination", ["Bard", "Cleric", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "1 mile", "10 minutes", "C", "Creates an invisible sensor within 1 mile in a familiar or obvious location, allowing you to see or hear through it."],
  ["Conjure Animals", 3, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes (5.5e) / 1 hr (5e)", "C", "Summons a pack of spectral fey beasts (3d10 slashing pack in 5.5e; summoned beasts in 5e) that harry enemies."],
  ["Conjure Barrage", 3, "Conjuration", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self (60-ft cone)", "Instantaneous", "", "Creates a 60-foot cone of spectral weapons, dealing 5d8 force damage (5.5e) or 3d8 weapon damage (5e) to enemies on a failed DEX save."],
  ["Counterspell", 3, "Abjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Reaction", "60 feet", "Instantaneous", "", "Interrupts a creature in the process of casting a spell (CON save to dissipate without losing slot in 5.5e; auto-stops level 3 or lower in 5e)."],
  ["Create Food and Water", 3, "Conjuration", ["Artificer", "Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "Instantaneous", "", "Creates 45 pounds of food and 30 gallons of water, enough to sustain up to 15 humanoids or 5 steeds for 24 hours."],
  ["Crusader's Mantle", 3, "Evocation", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "1 minute", "C", "Holy power radiates from you in a 30-foot aura; friendly creatures in the aura deal an extra 1d4 radiant damage when they hit with weapon attacks."],
  ["Daylight", 3, "Evocation", ["Cleric", "Druid", "Paladin", "Ranger", "Sorcerer"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 hour", "", "A 60-foot-radius sphere of bright sunlight (in 5.5e) or bright light spreads out from a point you choose, dispelling magical darkness."],
  ["Dispel Magic", 3, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Instantaneous", "", "Automatically ends spells of 3rd level or lower on a target, and makes an ability check (DC 10 + spell level) for higher-level spells."],
  ["Elemental Weapon", 3, "Transmutation", ["Artificer", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "A nonmagical weapon you touch becomes a magic weapon with a +1 bonus to attack rolls and deals an extra 1d4 elemental damage."],
  ["Enemies Abound", 3, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "1 minute", "C", "Target must make an INT save or regard all creatures it can see as enemies, choosing targets at random whenever it attacks."],
  ["Erupting Earth", 3, "Transmutation", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "Instantaneous", "", "A fountain of churned earth and stone erupts in a 20-foot cube, dealing 3d12 bludgeoning damage (DEX save) and creating difficult terrain."],
  ["Fast Friends", 3, "Enchantment", ["Bard", "Cleric", "Wizard"], ["5e"], "AI", "1 Action", "30 feet", "1 hour", "C", "Charms a humanoid on a failed WIS save into performing tasks and favors for you in a friendly manner."],
  ["Fear", 3, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft cone)", "1 minute", "C", "Projects a phantasmal image of worst fears; creatures in a 30-ft cone fail a WIS save or become Frightened and must Dash away."],
  ["Feign Death", 3, "Necromancy", ["Bard", "Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "R", "Places a willing creature into a cataleptic state that is indistinguishable from death, granting resistance to all damage except psychic."],
  ["Fireball", 3, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "Instantaneous", "", "A bright streak flashes to a point you choose and blossoms into a 20-foot-radius explosion of flame dealing 8d6 fire damage (DEX save for half)."],
  ["Flame Arrows", 3, "Transmutation", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "Touch", "1 hour", "C", "Touches a quiver containing arrows or bolts; up to 12 pieces of ammunition drawn from it deal an extra 1d6 fire damage on a hit."],
  ["Fly", 3, "Transmutation", ["Artificer", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "10 minutes", "C", "Touch a willing creature; the target gains a flying speed of 60 feet for the duration."],
  ["Gaseous Form", 3, "Transmutation", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "Transforms a willing creature and everything it's wearing into a misty cloud with a 10 ft fly speed, resistance to damage, and ability to pass through cracks."],
  ["Glyph of Warding", 3, "Abjuration", ["Artificer", "Bard", "Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "1 Hour", "Touch", "Until dispelled or triggered", "", "Inscribes a glyph that harms other creatures, either exploding with 5d8 elemental damage in a 20-ft sphere or casting a stored 3rd-level spell."],
  ["Haste", 3, "Transmutation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Doubles a willing creature's speed, grants +2 AC, advantage on DEX saves, and an extra action each turn (causes 1 round of lethargy when it ends)."],
  ["Hunger of Hadar", 3, "Conjuration", ["Warlock"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "1 minute", "C", "Opens a 20-foot-radius sphere of blackness and cold tendrils; blinds creatures inside and deals 2d6 cold + 2d6 acid damage."],
  ["Hypnotic Pattern", 3, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Creates a twisting pattern of colors in a 30-foot cube; creatures that fail a WIS save become charmed, incapacitated, and have speed 0."],
  ["Incite Greed", 3, "Enchantment", ["Cleric", "Warlock", "Wizard"], ["5e"], "AI", "1 Action", "30 feet", "1 minute", "C", "Present a gem; creatures within 30 feet that fail a WIS save are charmed and must use their movement to approach you."],
  ["Intellect Fortress", 3, "Abjuration", ["Artificer", "Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "TCE", "1 Action", "30 feet", "1 hour", "C", "Grants a willing creature resistance to psychic damage and advantage on Intelligence, Wisdom, and Charisma saving throws."],
  ["Leomund's Tiny Hut", 3, "Evocation", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Self (10-ft hemisphere)", "8 hours", "R", "A 10-foot-radius immobile dome of force springs into existence around you, providing comfortable shelter and blocking outside spells and creatures."],
  ["Life Transference", 3, "Necromancy", ["Cleric", "Wizard"], ["5e"], "XGE", "1 Action", "30 feet", "Instantaneous", "", "Sacrifice your own health to mend another's injuries: you take 4d8 necrotic damage, and one creature of your choice regains twice that amount."],
  ["Lightning Arrow", 3, "Transmutation", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "Instantaneous (5.5e) / 1 min (5e)", "", "Turns your ranged weapon attack into a lightning bolt dealing 4d8 lightning damage on hit (half on miss) and 2d8 to creatures within 10 feet (DEX save)."],
  ["Lightning Bolt", 3, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (100-ft line)", "Instantaneous", "", "A stroke of lightning forming a line 100 feet long and 5 feet wide blasts out from you, dealing 8d6 lightning damage (DEX save for half)."],
  ["Magic Circle", 3, "Abjuration", ["Cleric", "Paladin", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "10 feet", "1 hour", "", "Creates a 10-foot-radius, 20-foot-tall cylinder of magical energy that wards against (or traps) celestials, elementals, fey, fiends, or undead."],
  ["Major Image", 3, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "Creates the visual, auditory, olfactory, and thermal image of an object or creature no larger than a 20-foot cube."],
  ["Mass Healing Word", 3, "Abjuration", ["Bard", "Cleric"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "60 feet", "Instantaneous", "", "Call out words of restoration; up to 6 creatures of your choice within range regain 2d4 + spellcasting modifier HP (5.5e) or 1d4 + mod (5e)."],
  ["Meld into Stone", 3, "Transmutation", ["Cleric", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "8 hours", "R", "Step into a stone object or surface large enough to fully contain your body, merging yourself and your equipment with the stone."],
  ["Melf's Minute Meteors", 3, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "Creates six tiny meteors orbiting you; hurl one or two as a bonus action to explode in a 5-ft radius for 2d6 fire damage (DEX save)."],
  ["Nondetection", 3, "Abjuration", ["Bard", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "8 hours", "", "Hides a target that you touch from divination magic and prevents it from being perceived through magical scrying sensors."],
  ["Phantom Steed", 3, "Illusion", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "30 feet", "1 hour", "R", "A Large quasi-real, horselike creature appears on the ground with a 100-foot speed (able to travel 10 miles in an hour, or 13 miles at a fast pace)."],
  ["Plant Growth", 3, "Transmutation", ["Bard", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action or 8 Hours", "150 feet", "Instantaneous", "", "Overgrows plants in a 100-ft radius (requiring 4 feet of movement for every 1 foot moved) or enriches crops in a half-mile radius for 1 year."],
  ["Protection from Energy", 3, "Abjuration", ["Artificer", "Cleric", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "For the duration, the willing creature you touch has resistance to one damage type of your choice: acid, cold, fire, lightning, or thunder."],
  ["Pulse Wave", 3, "Evocation", ["Wizard"], ["5e"], "EGW", "1 Action", "Self (30-ft cone)", "Instantaneous", "", "Intense pressure in a 30-ft cone deals 6d6 force damage and either pulls or pushes creatures 15 feet on a failed CON save."],
  ["Remove Curse", 3, "Abjuration", ["Cleric", "Paladin", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "At your touch, all curses affecting one creature or object end, and if the object is a cursed magic item, breaks the owner's attunement."],
  ["Revivify", 3, "Necromancy", ["Artificer", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "Touch a creature that has died within the last minute; that creature returns to life with 1 hit point."],
  ["Sending", 3, "Divination", ["Bard", "Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Unlimited", "Instantaneous", "", "Send a short message of 25 words or less to a creature with which you are familiar anywhere on the same or another plane, and it can reply."],
  ["Sleet Storm", 3, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "1 minute", "C", "Freezing rain and sleet fall in a 40-foot-radius cylinder, extinguishing flames, heavily obscuring, knocking prone (DEX save), and breaking concentration."],
  ["Slow", 3, "Transmutation", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Alters time around up to 6 creatures (WIS save): halves speed, -2 AC/DEX saves, no reactions, 1 attack per turn, and delays spells."],
  ["Speak with Dead", 3, "Necromancy", ["Bard", "Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "10 feet", "10 minutes", "", "Grants the semblance of life and intelligence to a corpse, allowing it to answer up to 5 questions you pose."],
  ["Speak with Plants", 3, "Transmutation", ["Bard", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "10 minutes", "", "Imbues plants within 30 feet of you with limited sentience and animation, allowing them to communicate with you and clear difficult terrain."],
  ["Spirit Guardians", 3, "Conjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "Self (15-ft radius)", "10 minutes", "C", "Calls forth angelic, fey, or fiendish spirits in a 15-ft emanation; halves enemy speed and deals 3d8 radiant or necrotic damage (WIS save)."],
  ["Spirit Shroud", 3, "Necromancy", ["Cleric", "Paladin", "Warlock", "Wizard"], ["5e"], "TCE", "1 Bonus Action", "Self", "1 minute", "C", "Spirits of the dead flit around you: any attack you make against a creature within 10 ft deals +1d8 radiant, necrotic, or cold damage and prevents healing."],
  ["Stinking Cloud", 3, "Conjuration", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "1 minute", "C", "Creates a 20-foot-radius sphere of yellow, nauseating gas; creatures inside must make a CON save or waste their action retching and reeling."],
  ["Summon Fey", 3, "Conjuration", ["Druid", "Ranger", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth a fey spirit (Fuming, Mirthful, or Tricksy) that fights as your ally and teleports with fey step each turn."],
  ["Summon Lesser Demons", 3, "Conjuration", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 hour", "C", "Summons a group of hostile minor demons from the Abyss that attack the nearest non-demons (you can draw a protective blood circle)."],
  ["Summon Shadowspawn", 3, "Conjuration", ["Warlock", "Wizard"], ["5e"], "TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth a shadowy spirit (Fury, Despair, or Fear) that fights alongside you and emits a terrifying scream."],
  ["Summon Undead", 3, "Necromancy", ["Warlock", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth an undead spirit (Ghostly, Putrid, or Skeletal) that manifests to aid you in battle."],
  ["Thunder Step", 3, "Conjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "Instantaneous", "", "Teleport yourself and one willing creature up to 90 feet; a thunderous boom at your departure space deals 3d10 thunder damage in a 10-ft radius (CON save)."],
  ["Tidal Wave", 3, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "Instantaneous", "", "Conjures a wave of water up to 30 ft long, 10 ft wide, and 10 ft tall that deals 4d8 bludgeoning damage and knocks targets prone (DEX save)."],
  ["Tiny Servant", 3, "Transmutation", ["Artificer", "Wizard"], ["5e"], "XGE", "1 Minute", "Touch", "8 hours", "", "Touches one Tiny, nonmagical object and animates it into a loyal creature with blindsight, legs, and arms for 8 hours."],
  ["Tongues", 3, "Divination", ["Bard", "Cleric", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "Grants a creature the ability to understand any spoken language it hears, and any creature that knows at least one language understands what it says."],
  ["Vampiric Touch", 3, "Necromancy", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Your shadow-wreathed hand makes melee spell attacks dealing 3d6 necrotic damage, and you regain HP equal to half the necrotic damage dealt."],
  ["Wall of Sand", 3, "Evocation", ["Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "10 minutes", "C", "Creates a swirling wall of sand up to 30 ft long, 10 ft high, and 10 ft thick that blinds creatures inside and costs 3 feet of movement per foot."],
  ["Wall of Water", 3, "Evocation", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "10 minutes", "C", "Conjures a wall of water 30 ft long, 10 ft high, and 1 ft thick that imposes disadvantage on ranged attacks, halves fire damage, and freezes from cold."],
  ["Water Breathing", 3, "Transmutation", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "24 hours", "R", "Grants up to ten willing creatures you can see within range the ability to breathe underwater for 24 hours."],
  ["Water Walk", 3, "Transmutation", ["Artificer", "Cleric", "Druid", "Ranger", "Sorcerer"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "R", "Grants up to ten willing creatures the ability to move across any liquid surface (water, acid, mud, snow, quicksand, lava) as if it were solid ground."],
  ["Wind Wall", 3, "Evocation", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "A wall of strong wind 50 ft long and 15 ft high rises from the ground, dealing 3d8 bludgeoning damage (STR save) and deflecting arrows/bolts and gases."],

  // ==================== LEVEL 4 ====================
  ["Arcane Eye", 4, "Divination", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "C", "Creates an invisible, hovering magical eye with Darkvision that you can move 30 feet per round to scout."],
  ["Aura of Life", 4, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "10 minutes", "C", "Life-preserving energy radiates in a 30-ft aura: allies gain resistance to necrotic damage, immune to max HP reduction, and heal to 1 HP if at 0 HP."],
  ["Aura of Purity", 4, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "10 minutes", "C", "Purifying energy radiates in a 30-ft aura: allies cannot be diseased, have resistance to poison damage, and have advantage on saves against many conditions."],
  ["Banishment", 4, "Abjuration", ["Cleric", "Paladin", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet (5.5e) / 60 ft (5e)", "1 minute", "C", "Banishes one creature you can see to a harmless demiplane or its native plane on a failed CHA save."],
  ["Blight", 4, "Necromancy", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "Instantaneous", "", "Drains moisture and vitality from a creature, dealing 8d8 necrotic damage on a failed CON save (magical plants have disadvantage and take max damage in 5e)."],
  ["Charm Monster", 4, "Enchantment", ["Bard", "Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "30 feet", "1 hour", "", "Attempts to charm any creature (regardless of creature type) you can see within range on a failed WIS save."],
  ["Compulsion", 4, "Enchantment", ["Bard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Creatures of your choice within 30 feet that fail a WIS save are forced to move in a direction you specify on each of their turns."],
  ["Confusion", 4, "Enchantment", ["Bard", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "1 minute", "C", "Assaults and twists minds in a 10-foot-radius sphere (WIS save), causing targets to roll a d10 each turn for erratic behavior."],
  ["Conjure Minor Elementals", 4, "Conjuration", ["Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (15-ft emanation) / 90 ft", "10 minutes (5.5e) / 1 hr (5e)", "C", "In 5.5e: creates a 15-ft elemental emanation adding +2d8 elemental damage to your attacks. In 5e: summons minor elementals."],
  ["Conjure Woodland Beings", 4, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self (10-ft emanation) / 60 ft", "10 minutes (5.5e) / 1 hr (5e)", "C", "In 5.5e: 10-ft fey emanation dealing 5d8 force damage (WIS save) and allowing Disengage as a bonus action. In 5e: summons fey creatures."],
  ["Control Water", 4, "Transmutation", ["Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "300 feet", "10 minutes", "C", "Control any freestanding water inside a 100-foot cube: cause a Flood, Part Water, Redirect Flow, or create a Whirlpool."],
  ["Death Ward", 4, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "8 hours", "", "Grants a measure of protection from death: the first time the target would drop to 0 HP, it instead drops to 1 HP, or negates an instant-death effect."],
  ["Dimension Door", 4, "Conjuration", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "500 feet", "Instantaneous", "", "Teleport yourself and up to one willing creature of your size or smaller to any spot within 500 feet, even without line of sight."],
  ["Divination", 4, "Divination", ["Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "Instantaneous", "R", "Puts you in contact with a god or a god's servants to get a truthful reply (short phrase or rhyme) about a specific goal or event within 7 days."],
  ["Dominate Beast", 4, "Enchantment", ["Druid", "Ranger", "Sorcerer"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Beguiles a beast that you can see within range on a failed WIS save, allowing you to telepathically command its actions."],
  ["Elemental Bane", 4, "Transmutation", ["Artificer", "Druid", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "1 minute", "C", "Target loses resistance to a chosen elemental damage type on a failed CON save and takes +2d6 damage the first time each turn it takes that damage."],
  ["Evard's Black Tentacles", 4, "Conjuration", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "1 minute", "C", "Squirming, ebony tentacles fill a 20-foot square on the ground, turning it into difficult terrain that restrains and deals 3d6 bludgeoning damage."],
  ["Fabricate", 4, "Transmutation", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "120 feet", "Instantaneous", "", "Converts raw materials you can see into finished products of the same material (such as trees into a wooden bridge, or flax into clothes)."],
  ["Find Greater Steed", 4, "Conjuration", ["Paladin"], ["5e"], "XGE", "10 Minutes", "30 feet", "Instantaneous", "", "Summons a powerful spirit that assumes the form of a loyal, majestic mount such as a Griffon, Pegasus, Peryton, Dire Wolf, Rhinoceros, or Saber-Toothed Tiger."],
  ["Fire Shield", 4, "Evocation", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "10 minutes", "", "Thin and wispy flames wreathe your body (Warm or Chill Shield), granting resistance to cold or fire damage and dealing 2d8 fire/cold to melee attackers."],
  ["Fount of Moonlight", 4, "Evocation", ["Bard", "Druid"], ["5.5e"], "PHB 2024", "1 Action", "Self", "10 minutes", "C", "Magical moonlight wreathes you: grants resistance to radiant damage, +2d6 radiant damage on melee attacks, and a reaction to blind an attacker within 60 ft."],
  ["Freedom of Movement", 4, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "For the duration, the target's movement is unaffected by difficult terrain, spells cannot reduce its speed or paralyze/restrain it, and it escapes grapples easily."],
  ["Galder's Speedy Courier", 4, "Conjuration", ["Warlock", "Wizard"], ["5e"], "LLK", "1 Action", "10 feet", "10 minutes", "", "Summons a Small air elemental with a 3-ft chest; place items inside and name a creature you've met to have the chest delivered instantly on the same plane."],
  ["Giant Insect", 4, "Conjuration", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet (5.5e) / 30 ft (5e)", "10 minutes", "C", "Summons a Giant Centipede, Spider, or Wasp spirit (5.5e) or transforms normal insects into giant versions (5e) to fight at your command."],
  ["Grasping Vine", 4, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "30 feet", "1 minute", "C", "Conjures a vine that lashes out at creatures within 30 feet (melee spell attack for 4d8 bludgeoning + 30-ft pull in 5.5e; DEX save pull in 5e)."],
  ["Gravity Sinkhole", 4, "Evocation", ["Wizard"], ["5e"], "EGW", "1 Action", "120 feet", "Instantaneous", "", "A 20-foot-radius sphere of crushing dark matter deals 5d10 force damage and pulls creatures to the center on a failed CON save."],
  ["Greater Invisibility", 4, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 minute", "C", "You or a creature you touch becomes invisible until the spell ends — and the invisibility does NOT end when the target attacks or casts a spell."],
  ["Guardian of Faith", 4, "Conjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "8 hours", "", "A Large spectral guardian appears and hovers for 8 hours; hostile creatures moving within 10 ft take 20 radiant damage (DEX save for half) up to 60 total."],
  ["Guardian of Nature", 4, "Transmutation", ["Druid", "Ranger"], ["5e"], "XGE", "1 Bonus Action", "Self", "1 minute", "C", "Transforms you into a Primal Beast (+10 ft speed, darkvision, advantage on STR attacks, +1d6 force) or Great Tree (temp HP, advantage on DEX/WIS attacks)."],
  ["Hallucinatory Terrain", 4, "Illusion", ["Bard", "Druid", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "300 feet", "24 hours", "", "Makes natural terrain in a 150-foot cube look, sound, and smell like some other sort of natural terrain."],
  ["Ice Storm", 4, "Evocation", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "300 feet", "Instantaneous", "", "A hail of rock-hard ice pounds the ground in a 20-foot-radius, 40-foot-high cylinder, dealing 2d8 bludgeoning + 4d6 cold damage (DEX save) and difficult terrain."],
  ["Leomund's Secret Chest", 4, "Conjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Until dispelled", "", "Hides a chest and all its contents on the Ethereal Plane, allowing you to summon and dismiss it at will using a Tiny replica."],
  ["Locate Creature", 4, "Divination", ["Bard", "Cleric", "Druid", "Paladin", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "C", "Sense the direction to the location of a familiar or specific kind of creature within 1,000 feet of you."],
  ["Mordenkainen's Faithful Hound", 4, "Conjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "8 hours", "", "Conjures a phantom watchdog that barks at intruders within 30 feet and bites hostile creatures within 5 feet for 4d8 force/piercing damage."],
  ["Mordenkainen's Private Sanctum", 4, "Abjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "120 feet", "24 hours", "", "Secures an area up to a 100-foot cube against sound, vision, divination sensors, and teleportation."],
  ["Otiluke's Resilient Sphere", 4, "Abjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "A sphere of shimmering force encloses a Large or smaller creature or object (DEX save), making it completely immune to all damage and effects across the barrier."],
  ["Phantasmal Killer", 4, "Illusion", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Taps into the nightmares of a creature (WIS save), frightening it and dealing 4d10 psychic damage every turn (half on initial save in 5.5e)."],
  ["Polymorph", 4, "Transmutation", ["Bard", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 hour", "C", "Transforms a creature you can see into a Beast whose Challenge Rating is no higher than the target's level or CR (WIS save for unwilling)."],
  ["Raulothim's Psychic Lance", 4, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e"], "FTD", "1 Action", "120 feet", "Instantaneous", "", "Fires a shimmering lance of psychic power at a creature you can see OR name within range, dealing 7d6 psychic damage and incapacitating it (INT save)."],
  ["Shadow of Moil", 4, "Necromancy", ["Warlock"], ["5e"], "XGE", "1 Action", "Self", "1 minute", "C", "Flame-like shadows wreathe your body, making you heavily obscured, granting resistance to radiant damage, and dealing 2d8 necrotic damage to attackers within 10 ft."],
  ["Sickening Radiance", 4, "Evocation", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "10 minutes", "C", "Dim, greenish light spreads in a 30-foot-radius sphere; creatures failing a CON save take 4d10 radiant damage, suffer 1 level of exhaustion, and cannot be invisible."],
  ["Spirit of Death", 4, "Necromancy", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "BMT", "1 Action", "60 feet", "1 minute", "C", "Calls forth a Reaper spirit that haunts a chosen creature, gaining advantage on attacks against it and frightening it."],
  ["Staggering Smite", 4, "Enchantment", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "Instantaneous (5.5e) / 1 min (5e)", "", "Your melee hit pierces both body and mind, dealing +4d6 psychic damage and stunning the target until the end of your next turn on a failed WIS save (5.5e)."],
  ["Stone Shape", 4, "Transmutation", ["Artificer", "Cleric", "Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "Touches a stone object of Medium size or smaller or a section of stone no more than 5 feet in any dimension and forms it into any shape that suits your purpose."],
  ["Stoneskin", 4, "Transmutation", ["Artificer", "Druid", "Ranger", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "C", "Turns the flesh of a willing creature you touch as hard as stone, granting resistance to nonmagical bludgeoning, piercing, and slashing damage."],
  ["Storm Sphere", 4, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "150 feet", "1 minute", "C", "A 20-foot-radius sphere of whirling air deals 2d6 bludgeoning damage (STR save) and lets you hurl 4d6 lightning bolts up to 60 ft as a bonus action."],
  ["Summon Aberration", 4, "Conjuration", ["Warlock", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth an aberrant spirit (Beholderkin, Mind Flayer/Slaad, or Star Spawn) to fight alongside you."],
  ["Summon Construct", 4, "Conjuration", ["Artificer", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth the spirit of a construct (Clay, Metal, or Stone) that manifests as a loyal golem-like ally."],
  ["Summon Elemental", 4, "Conjuration", ["Druid", "Ranger", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth an elemental spirit (Air, Earth, Fire, or Water) that manifests in an unoccupied space to battle your enemies."],
  ["Summon Greater Demon", 4, "Conjuration", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 hour", "C", "Summons a CR 5 or lower demon from the Abyss; it makes a CHA save at the end of each of its turns to break free of your control."],
  ["Vitriolic Sphere", 4, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "150 feet", "Instantaneous", "", "A glowing 1-ft ball of emerald acid streaks to a point and explodes in a 20-ft sphere, dealing 10d4 acid damage + 5d4 acid at the end of next turn (DEX save)."],
  ["Wall of Fire", 4, "Evocation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Creates a blazing wall of fire up to 60 ft long (or 20-ft ringed wall), dealing 5d8 fire damage to creatures within 10 ft of its hot side."],
  ["Watery Sphere", 4, "Conjuration", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "1 minute", "C", "Conjures a sphere of water with a 5-foot radius that can hover and restrain up to 4 Medium or 1 Large creature on a failed STR save."],

  // ==================== LEVEL 5 ====================
  ["Animate Objects", 5, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Objects come to life at your command! Animates up to 10 (5e) or spellcasting mod (5.5e) nonmagical objects to obey your commands and attack."],
  ["Antilife Shell", 5, "Abjuration", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "Self (10-ft radius)", "1 hour", "C", "A shimmering barrier extends out from you in a 10-foot radius, preventing any living creature (other than Undead or Constructs) from passing or reaching through."],
  ["Awaken", 5, "Transmutation", ["Bard", "Druid"], ["5e", "5.5e"], "PHB", "8 Hours", "Touch", "Instantaneous", "", "Grants a Huge or smaller beast or plant an Intelligence of 10, the ability to speak one language, and (if a plant) the ability to move its limbs/roots."],
  ["Banishing Smite", 5, "Conjuration", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Self", "1 minute", "C", "Your weapon attack deals an extra 5d10 force damage; if this reduces the target to 50 hit points or fewer, it is banished to a harmless demiplane."],
  ["Bigby's Hand", 5, "Evocation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "1 minute", "C", "Creates a Large hand of shimmering translucent force that can punch (4d8 force), push, grapple/crush, or interpose itself to provide cover."],
  ["Circle of Power", 5, "Abjuration", ["Cleric", "Paladin", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "10 minutes", "C", "Divine energy radiates in a 30-ft aura: friendly creatures gain advantage on saving throws against spells and magical effects, and take 0 damage on successful saves."],
  ["Cloudkill", 5, "Conjuration", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "Creates a 20-foot-radius sphere of poisonous, yellow-green fog that moves 10 feet away each turn and deals 5d8 poison damage (CON save for half)."],
  ["Commune", 5, "Divination", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "1 minute", "R", "Contact your deity or a divine proxy and ask up to three questions that can be answered with a yes or no."],
  ["Commune with Nature", 5, "Divination", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "Instantaneous", "R", "Briefly become one with nature and gain knowledge of up to three facts of the surrounding territory (3 miles outdoors, 300 ft underground)."],
  ["Cone of Cold", 5, "Evocation", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (60-ft cone)", "Instantaneous", "", "A blast of cold air erupts from your hands in a 60-foot cone, dealing 8d8 cold damage on a failed CON save and turning killed creatures into frozen statues."],
  ["Conjure Elemental", 5, "Conjuration", ["Druid", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action (5.5e) / 1 Min (5e)", "60 feet (5.5e) / 90 ft (5e)", "10 minutes (5.5e) / 1 hr (5e)", "C", "Conjures a Large intangible elemental spirit (5.5e: restrains + 8d8 elemental damage) or summons an elemental servant (5e)."],
  ["Conjure Volley", 5, "Conjuration", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "Instantaneous", "", "Hurls a weapon or ammunition into the air to rain down spectral weapons in a 40-foot-radius, 20-foot-high cylinder for 8d8 force/weapon damage (DEX save)."],
  ["Contact Other Plane", 5, "Divination", ["Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "1 minute", "R", "Mentally contact a demigod, the spirit of a long-dead sage, or some other mysterious entity from another plane to ask 5 one-word-answer questions (INT save)."],
  ["Contagion", 5, "Necromancy", ["Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "7 days", "", "Your touch inflicts a magical contagion: deals 11d8 necrotic damage + Poisoned and disadvantage on a chosen ability's saves (5.5e) or slimy/blinding disease (5e)."],
  ["Control Winds", 5, "Transmutation", ["Druid", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "300 feet", "1 hour", "C", "Takes control of the air in a 100-foot cube: choose Gusts, a Downdraft (knocks flying creatures prone), or an Updraft (halves fall damage, +10 ft jump)."],
  ["Creation", 5, "Illusion", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "30 feet", "Special", "", "Pulls wisps of shadow material from the Shadowfell to create a nonliving object of vegetable matter or mineral within a 5-foot cube."],
  ["Danse Macabre", 5, "Necromancy", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 hour", "C", "Threads of dark power leap from your fingers to pierce up to 5 Small or Medium corpses, raising them immediately as skeletons or zombies with +spell mod to attacks/damage."],
  ["Dawn", 5, "Evocation", ["Cleric", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 minute", "C", "Calls down a 30-foot-radius, 40-foot-high cylinder of harsh, brilliant sunlight dealing 4d10 radiant damage on a failed CON save."],
  ["Destructive Wave", 5, "Evocation", ["Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self (30-ft radius)", "Instantaneous", "", "Strike the ground, creating a burst of divine energy; chosen creatures within 30 feet take 5d6 thunder + 5d6 radiant or necrotic damage and fall prone (CON save)."],
  ["Dispel Evil and Good", 5, "Abjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Shimmering energy surrounds you: celestials, elementals, fey, fiends, and undead have disadvantage on attacks against you, and you can Break Enchantment or Dismiss them."],
  ["Dominate Person", 5, "Enchantment", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Beguiles a humanoid that you can see within range on a failed WIS save, establishing a telepathic link to command its actions or take total control."],
  ["Dream", 5, "Illusion", ["Bard", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Special", "8 hours", "", "Shapes a creature's dreams on the same plane of existence to converse with it or turn the dream into a monstrous nightmare dealing 3d6 psychic damage and preventing rest."],
  ["Enervation", 5, "Necromancy", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 minute", "C", "A tendril of inky darkness tethers you to a target (DEX save), dealing 4d8 necrotic damage each turn and healing you for half the amount dealt."],
  ["Far Step", 5, "Conjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Bonus Action", "Self", "1 minute", "C", "You teleport up to 60 feet to an unoccupied space you can see, and on each of your turns before the spell ends, you can use a bonus action to teleport 60 feet again."],
  ["Flame Strike", 5, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "A vertical column of divine fire roars down in a 10-foot-radius, 40-foot-high cylinder, dealing 5d6 fire + 5d6 radiant (5.5e) or 4d6 + 4d6 (5e) damage (DEX save)."],
  ["Geas", 5, "Enchantment", ["Bard", "Cleric", "Druid", "Paladin", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "60 feet", "30 days", "", "Places a magical command on a creature you can see (WIS save), charming it for 30 days and dealing 5d10 psychic damage once per day if it acts directly counter to your instructions."],
  ["Greater Restoration", 5, "Abjuration", ["Artificer", "Bard", "Cleric", "Druid", "Paladin", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "Instantaneous", "", "Imbues a creature you touch with positive energy to undo a debilitating effect: removes 1 level of exhaustion, charmed/petrified, a curse, ability score reduction, or max HP reduction."],
  ["Hallow", 5, "Abjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "24 Hours", "Touch", "Until dispelled", "", "Infuses an area up to a 60-foot radius with holy (or unholy) power, barring fiends/fey/celestials/undead and binding a secondary wondrous effect (like Silence, Courage, or Energy Vulnerability)."],
  ["Hold Monster", 5, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "1 minute", "C", "Choose any creature that you can see within range; the target must succeed on a WIS save or be paralyzed for the duration."],
  ["Holy Weapon", 5, "Evocation", ["Cleric", "Paladin"], ["5e"], "XGE", "1 Bonus Action", "Touch", "1 hour", "C", "Imbues a weapon you touch with holy power: sheds bright light, deals +2d8 radiant damage on hit, and can be dismissed as a bonus action for a 30-ft blinding 4d8 radiant burst."],
  ["Immolation", 5, "Evocation", ["Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "90 feet", "1 minute", "C", "Flames wreathe one creature you can see, dealing 8d6 fire damage on a failed DEX save and 4d6 fire damage at the end of each of its turns."],
  ["Infernal Calling", 5, "Conjuration", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Minute", "90 feet", "1 hour", "C", "Calls a devil of CR 6 or lower from the Nine Hells, contesting its Insight with your Deception/Persuasion or commanding it with its true talisman."],
  ["Insect Plague", 5, "Conjuration", ["Cleric", "Druid", "Sorcerer"], ["5e", "5.5e"], "PHB", "1 Action", "300 feet", "10 minutes", "C", "Swarming, biting locusts fill a 20-foot-radius sphere, lightly obscuring the area, making it difficult terrain, and dealing 4d10 piercing damage (CON save)."],
  ["Jallarzi's Storm of Radiance", 5, "Evocation", ["Warlock", "Wizard"], ["5.5e"], "PHB 2024", "1 Action", "120 feet", "1 minute", "C", "Forms a 10-foot-radius, 40-foot-high cylinder of flashing light and thunder that blinds/deafens creatures inside, blocks verbal casting, and deals 2d10 radiant + 2d10 thunder (CON save)."],
  ["Legend Lore", 5, "Divination", ["Bard", "Cleric", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "Self", "Instantaneous", "", "Name or describe a famous person, place, or object to brings to your mind a brief summary of the significant lore and forgotten stories about the thing."],
  ["Maelstrom", 5, "Evocation", ["Druid"], ["5e"], "XGE", "1 Action", "120 feet", "1 minute", "C", "A swirling mass of 5-foot-deep water appears in a 30-foot radius, dealing 6d6 bludgeoning damage and pulling creatures 10 feet toward the center (STR save)."],
  ["Mass Cure Wounds", 5, "Abjuration", ["Bard", "Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "A wave of healing energy washes out from a point you choose: up to 6 creatures in a 30-foot-radius sphere regain 5d8 + mod (5.5e) or 3d8 + mod (5e) HP."],
  ["Mislead", 5, "Illusion", ["Bard", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 hour", "C", "You become invisible at the same time that an illusory double of you appears where you are standing, which you can move, speak, and see through."],
  ["Modify Memory", 5, "Enchantment", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Attempts to reshape another creature's memories (WIS save), allowing you to eliminate, clarify, or fabricate its memory of an event up to 10 minutes long."],
  ["Negative Energy Flood", 5, "Necromancy", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "Instantaneous", "", "Sends ribbons of negative energy at one creature: deals 5d12 necrotic damage on a failed CON save (raising it as a zombie if killed), or grants 5d12/2 temp HP to an undead."],
  ["Passwall", 5, "Transmutation", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "", "A passage appears at a point of your choice on a wooden, plaster, or stone surface (such as a wall, ceiling, or floor), up to 5 ft wide, 8 ft tall, and 20 ft deep."],
  ["Planar Binding", 5, "Abjuration", ["Bard", "Cleric", "Druid", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Hour", "60 feet", "24 hours", "", "Attempts to bind a celestial, elemental, fey, or fiend to your service for 24 hours (or up to a year with higher spell slots) on a failed CHA save."],
  ["Raise Dead", 5, "Necromancy", ["Bard", "Cleric", "Paladin"], ["5e", "5.5e"], "PHB", "1 Hour", "Touch", "Instantaneous", "", "Returns a dead creature you touch to life, provided that it has been dead no longer than 10 days, neutralizing poisons and curing nonmagical diseases."],
  ["Rary's Telepathic Bond", 5, "Divination", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 hour", "R", "Forges a telepathic link among up to eight willing creatures of your choice within range, allowing instant mental communication across any distance on the same plane."],
  ["Reincarnate", 5, "Necromancy", ["Druid"], ["5e", "5.5e"], "PHB", "1 Hour", "Touch", "Instantaneous", "", "Touches a dead humanoid or piece of a dead humanoid (dead no longer than 10 days) and forms a brand-new adult body for it of a randomly rolled species/race."],
  ["Scrying", 5, "Divination", ["Bard", "Cleric", "Druid", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "Self", "10 minutes", "C", "See and hear a particular creature you choose that is on the same plane of existence (WIS save modified by how well you know the target and physical connection) or a known location."],
  ["Seeming", 5, "Illusion", ["Bard", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "8 hours", "", "Allows you to change the appearance of any number of creatures that you can see within range, giving each target you choose a new, illusory appearance."],
  ["Skill Empowerment", 5, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Wizard"], ["5e"], "XGE", "1 Action", "Touch", "1 hour", "C", "Grants a willing creature expertise (double proficiency bonus) in one skill of your choice in which it is already proficient for 1 hour."],
  ["Steel Wind Strike", 5, "Conjuration", ["Ranger", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "30 feet", "Instantaneous", "", "Flourish the weapon used in the casting and vanish to strike like the wind: make melee spell attacks against up to 5 creatures for 6d10 force damage each, then teleport next to one."],
  ["Summon Celestial", 5, "Conjuration", ["Cleric", "Paladin"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth a celestial spirit (Avenger with radiant bow or Defender with radiant mace + temp HP) to fight by your side."],
  ["Summon Dragon", 5, "Conjuration", ["Wizard"], ["5e", "5.5e"], "PHB 2024 / FTD", "1 Action", "60 feet", "1 hour", "C", "Calls forth a Dragon spirit (Summon Draconic Spirit in FTD) with flight, shared damage resistance, rend attacks, and a 30-foot breath weapon."],
  ["Swift Quiver", 5, "Transmutation", ["Ranger"], ["5e", "5.5e"], "PHB", "1 Bonus Action", "Touch", "1 minute", "C", "Transmutes your quiver so it produces an endless supply of nonmagical ammunition and allows you to make two ranged weapon attacks as a bonus action each turn (including on the turn cast in 5.5e)."],
  ["Synaptic Static", 5, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "120 feet", "Instantaneous", "", "Causes psychic energy to explode in a 20-foot-radius sphere: deals 8d6 psychic damage on a failed INT save and muddles thoughts (-1d6 to attacks, checks, and concentration saves for 1 min)."],
  ["Telekinesis", 5, "Transmutation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "10 minutes", "C", "Gain the ability to move or manipulate creatures (restraining and lifting them up to 30 ft per round) or objects weighing up to 1,000 pounds by thought."],
  ["Teleportation Circle", 5, "Conjuration", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "10 feet", "1 round", "", "Draws a 10-foot-diameter circle on the ground that links your location to a permanent teleportation circle of your choice whose sigil sequence you know."],
  ["Temporal Shunt", 5, "Transmutation", ["Wizard"], ["5e"], "EGW", "1 Reaction", "120 feet", "1 round", "", "Targets a creature in the process of attacking or casting a spell; on a failed WIS save, it vanishes into another point in time until the start of its next turn, wasting its attack/spell."],
  ["Transmute Rock", 5, "Transmutation", ["Artificer", "Druid", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "Until dispelled", "", "Turns a 40-foot cube of nonmagical rock into deep, restraining mud (or mud into solid stone, trapping creatures inside)."],
  ["Tree Stride", 5, "Conjuration", ["Druid", "Ranger"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Gain the ability to enter a tree and move from inside it to inside another tree of the same kind within 500 feet, costing only 5 feet of movement."],
  ["Wall of Force", 5, "Evocation", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "An invisible wall of force springs into existence (10-ft hemisphere/sphere or ten 10x10-ft panels); nothing can physically pass through it and it is immune to all damage."],
  ["Wall of Light", 5, "Evocation", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "120 feet", "10 minutes", "C", "A shimmering wall of bright light 60 ft long blinds nearby creatures (CON save), deals 4d8 radiant damage, and lets you fire 4d8 radiant beams from it."],
  ["Wall of Stone", 5, "Evocation", ["Artificer", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "A nonmagical wall of solid stone springs into existence (ten 10x10-ft or 10x20-ft panels), and becomes permanent if you maintain concentration for the whole 10 minutes."],
  ["Wrath of Nature", 5, "Evocation", ["Druid", "Ranger"], ["5e"], "XGE", "1 Action", "120 feet", "1 minute", "C", "Calls out to the spirits of nature in a 60-foot cube: trees slash for 4d6, roots create difficult terrain, grasses restrain, and rocks fly as a bonus action for 3d8."],
  ["Yolande's Regal Presence", 5, "Enchantment", ["Bard", "Wizard"], ["5.5e"], "PHB 2024", "1 Action", "Self (10-ft emanation)", "1 minute", "C", "Surrounds you with awesome majesty in a 10-foot emanation; enemies take 4d6 psychic damage, are knocked prone, and pushed 10 feet away on a failed WIS save."],

  // ==================== LEVEL 6 ====================
  ["Arcane Gate", 6, "Conjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "500 feet", "10 minutes", "C", "Creates linked teleportation portals at two points on the ground you can see within 500 feet, allowing instant travel between them."],
  ["Blade Barrier", 6, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "90 feet", "10 minutes", "C", "Creates a vertical wall of whirling, razor-sharp blades made of magical energy (up to 100 ft long or 60-ft ring) providing 3/4 cover and dealing 6d10 force/slashing damage (DEX save)."],
  ["Bones of the Earth", 6, "Transmutation", ["Druid"], ["5e"], "XGE", "1 Action", "120 feet", "Instantaneous", "", "Causes up to six pillars of stone (5-ft diameter, up to 30 ft tall) to burst from the ground, lifting creatures and pinching them against the ceiling for 6d6 bludgeoning damage."],
  ["Chain Lightning", 6, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "Instantaneous", "", "Creates a bolt of lightning that arcs toward a target of your choice, then तीन additional bolts leap from that target to up to 3 other targets within 30 feet for 10d8 lightning damage (DEX save)."],
  ["Circle of Death", 6, "Necromancy", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "150 feet", "Instantaneous", "", "A sphere of negative energy ripples out in a 60-foot-radius sphere from a point within range, dealing 8d8 (5.5e) / 8d6 (5e) necrotic damage on a failed CON save."],
  ["Conjure Fey", 6, "Conjuration", ["Druid", "Warlock"], ["5e", "5.5e"], "PHB", "1 Action (5.5e) / 1 Min (5e)", "60 feet (5.5e) / 90 ft (5e)", "10 minutes (5.5e) / 1 hr (5e)", "C", "Conjures a Medium Fey spirit that teleports 30 ft and makes melee spell attacks for 3d12 + mod psychic damage and Frightens (5.5e) or summons a CR 6 Fey (5e)."],
  ["Contingency", 6, "Abjuration", ["Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "Self", "10 days", "", "Cast a 5th-level or lower spell targeting yourself alongside Contingency; the companion spell takes effect automatically when a specific trigger circumstance you describe occurs."],
  ["Create Homunculus", 6, "Transmutation", ["Wizard"], ["5e"], "XGE", "1 Hour", "Touch", "Instantaneous", "", "Shapes clay, ash, mandrake root, and your own blood to create a loyal, telepathically linked homunculus companion that shares a bond across any distance on the same plane."],
  ["Create Undead", 6, "Necromancy", ["Cleric", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "10 feet", "Instantaneous", "", "Cast only at night on up to three corpses of Medium or Small humanoids to raise them as Ghouls under your control for 24 hours."],
  ["Disintegrate", 6, "Transmutation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "A thin green ray springs from your pointing finger: target makes a DEX save or takes 10d6 + 40 force damage (turning to fine gray dust if reduced to 0 HP) or destroys a 10-ft cube of force/matter."],
  ["Drawmij's Instant Summons", 6, "Conjuration", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Touch", "Until dispelled", "R", "Marks an object weighing 10 pounds or less with an invisible rune; crushing the sapphire used in the casting instantly teleports the item to your hand from anywhere."],
  ["Druid Grove", 6, "Abjuration", ["Druid"], ["5e"], "XGE", "10 Minutes", "Touch", "24 hours", "", "Invokes the spirits of nature to protect a 30-to-90-foot cube outdoors or underground with solid fog, grasping undergrowth, wind walls, and up to four awakened trees."],
  ["Eyebite", 6, "Necromancy", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self", "1 minute", "C", "Your eyes become an inky void; each turn target a creature within 60 feet with a WIS save to make it Asleep (unconscious), Panicked (frightened), or Sickened (poisoned)."],
  ["Find the Path", 6, "Divination", ["Bard", "Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "1 day", "C", "Automatically find the shortest, most direct physical route to a specific fixed location that you are familiar with on the same plane of existence."],
  ["Fizban's Platinum Shield", 6, "Abjuration", ["Sorcerer", "Wizard"], ["5e"], "FTD", "1 Bonus Action", "60 feet", "1 minute", "C", "Creates a field of silvery-platinum light around a creature: grants half cover (+2 AC/DEX saves), resistance to acid/cold/fire/lightning/poison, and Evasion."],
  ["Flesh to Stone", 6, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "1 minute", "C", "Attempts to turn one creature that you can see within range into stone: restrains on initial failed CON save, and petrifies permanently after 3 failed saves."],
  ["Forbiddance", 6, "Abjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "10 Minutes", "Touch", "1 day", "R", "Creates a ward against magical travel that protects up to 40,000 square feet of floor space, blocking teleportation/planar travel and dealing 5d10 radiant/necrotic damage to chosen outsider types."],
  ["Freezing Sphere", 6, "Evocation", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "300 feet", "Instantaneous", "", "A frigid globe of cold energy streaks to a point within 300 feet and explodes in a 60-foot-radius sphere for 10d6 cold damage (CON save) and freezes water."],
  ["Globe of Invulnerability", 6, "Abjuration", ["Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (10-ft radius)", "1 minute", "C", "An immobile, faintly shimmering barrier springs into existence in a 10-foot radius around you, completely blocking any spell of 5th level or lower cast from outside."],
  ["Gravity Fissure", 6, "Evocation", ["Wizard"], ["5e"], "EGW", "1 Action", "Self (100-ft line)", "Instantaneous", "", "Manifests a ravine of gravitational energy in a 100-ft-long, 5-ft-wide line dealing 8d8 force damage and pulling creatures within 10 feet into the line."],
  ["Guards and Wards", 6, "Abjuration", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "10 Minutes", "Touch", "24 hours", "", "Creates a ward that protects up to 2,500 square feet of floor space across a stronghold with fog-filled corridors, Arcane Locks, webs on stairs, and illusory doors."],
  ["Harm", 6, "Necromancy", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "Unleashes a virulent disease on a creature that you can see within range: target takes 14d6 necrotic damage on a failed CON save and has its HP maximum reduced by the damage taken."],
  ["Heal", 6, "Abjuration", ["Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "Choose a creature that you can see within range: positive energy surges through the target, causing it to regain 70 hit points and ending Blindness, Deafness, and Poisoned/diseases."],
  ["Heroes' Feast", 6, "Conjuration", ["Bard", "Cleric", "Druid"], ["5e", "5.5e"], "PHB", "10 Minutes", "30 feet", "Instantaneous", "", "Brings forth a magnificent feast for up to 12 creatures: cures diseases/poison, grants immunity to poison and frightened, advantage on WIS saves, and increases max HP by 2d10 for 24 hours."],
  ["Investiture of Flame", 6, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "Flames race across your body: grants immunity to fire damage, resistance to cold, 1d10 fire damage to adjacent foes, and an action to shoot a 15-ft line of 4d8 fire."],
  ["Investiture of Ice", 6, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "coats your body in rime: grants immunity to cold damage, resistance to fire, icy difficult terrain around you, and an action to unleash a 15-ft cone of 4d6 cold."],
  ["Investiture of Stone", 6, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "Stone covers your body: grants resistance to nonmagical bludgeoning/piercing/slashing, an action to cause a 15-ft earthquake knocking foes prone, and earth glide."],
  ["Investiture of Wind", 6, "Transmutation", ["Druid", "Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "Wind whirls around you: imposes disadvantage on ranged attacks against you, grants a 60-ft fly speed, and an action to create a 15-ft cube whirlwind (2d10 bludgeoning)."],
  ["Magic Jar", 6, "Necromancy", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Minute", "Self", "Until dispelled", "", "Your body falls into a catatonic state as your soul leaves it and enters the container you used for the spell's material component, allowing you to possess nearby humanoids."],
  ["Mass Suggestion", 6, "Enchantment", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "24 hours", "", "Suggest a course of activity (up to 25 words) to up to twelve creatures of your choice that you can see within range; targets that fail a WIS save pursue that course for 24 hours."],
  ["Mental Prison", 6, "Illusion", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "60 feet", "1 minute", "C", "Attempts to bind a creature within an illusory cell (INT save): deals 5d10 psychic damage, blinds/deafens it to the outside, and deals 10d10 psychic damage if it moves out."],
  ["Move Earth", 6, "Transmutation", ["Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "2 hours", "C", "Choose an area of terrain no larger than 40 feet on a side within range and reshape dirt, sand, or clay in the area (raising hills, digging trenches, or flattening ground) every 10 minutes."],
  ["Otto's Irresistible Dance", 6, "Enchantment", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "C", "Choose one creature that you can see within range: the target begins a comic dance in place, spending all its movement to dance and suffering disadvantage on DEX saves and attack rolls."],
  ["Planar Ally", 6, "Conjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "10 Minutes", "60 feet", "Instantaneous", "", "Beseech an otherworldly entity for aid, sending a celestial, an elemental, or a fiend loyal to the entity to bargain with you to perform a task in exchange for payment."],
  ["Primordial Ward", 6, "Abjuration", ["Druid"], ["5e"], "XGE", "1 Action", "Self", "1 minute", "C", "You have resistance to acid, cold, fire, lightning, and thunder damage, and when you take one of those damage types, you can use your reaction to gain immunity to it until the end of your next turn."],
  ["Programmed Illusion", 6, "Illusion", ["Bard", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Until dispelled", "", "Creates an illusion of an object, a creature, or some other visible phenomenon within range that activates when a specific condition occurs, lasting up to 5 minutes."],
  ["Scatter", 6, "Conjuration", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "XGE", "1 Action", "30 feet", "Instantaneous", "", "The air quivers around up to five creatures of your choice that you can see within range; an unwilling creature must succeed on a WIS save or be teleported up to 120 feet to a ground space."],
  ["Soul Cage", 6, "Necromancy", ["Warlock", "Wizard"], ["5e"], "XGE", "1 Reaction", "60 feet", "8 hours", "", "Snatches the soul of a humanoid as it dies and traps it inside a tiny silver cage; you can exploit the soul up to 6 times to heal 2d8, ask a question, gain advantage, or scry."],
  ["Summon Fiend", 6, "Conjuration", ["Warlock", "Wizard"], ["5e", "5.5e"], "PHB / TCE", "1 Action", "90 feet", "1 hour", "C", "Calls forth a fiendish spirit (Demon, Devil, or Yugoloth) from the Lower Planes that manifests as an ally to fight your foes."],
  ["Sunbeam", 6, "Evocation", ["Cleric", "Druid", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Self (60-ft line)", "1 minute", "C", "A beam of brilliant sunlight flashes out from your hand in a 5-foot-wide, 60-foot-long line each turn, dealing 6d8 radiant damage and blinding creatures on a failed CON save."],
  ["Tasha's Bubbling Cauldron", 6, "Conjuration", ["Warlock", "Wizard"], ["5.5e"], "PHB 2024", "1 Action", "5 feet", "10 minutes", "", "Conjures a claw-footed cauldron filled with bubbling liquid; produces a number of Common or Uncommon potions equal to your spellcasting ability modifier."],
  ["Tasha's Otherworldly Guise", 6, "Transmutation", ["Sorcerer", "Warlock", "Wizard"], ["5e"], "TCE", "1 Bonus Action", "Self", "1 minute", "C", "Draws on the magic of the Lower or Upper Planes to transform yourself: grants immunity to fire/poison or radiant/necrotic, 40-ft fly speed, +2 AC, magical weapon attacks, and Extra Attack."],
  ["Tenser's Transformation", 6, "Transmutation", ["Wizard"], ["5e"], "XGE", "1 Action", "Self", "10 minutes", "C", "Endows yourself with martial prowess: 50 temporary HP, advantage on weapon attacks, +2d12 force damage on weapon hits, proficiency in all armor/shields/weapons, and Extra Attack."],
  ["Transport via Plants", 6, "Conjuration", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "10 feet", "1 round", "", "Creates a magical link between a Large or larger inanimate plant within range and another plant, at any distance, on the same plane of existence."],
  ["True Seeing", 6, "Divination", ["Bard", "Cleric", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 hour", "", "Gives a willing creature you touch the ability to see things as they actually are: grants Truesight out to 120 feet, seeing through illusions, invisibility, shapechangers, and into the Ethereal Plane."],
  ["Wall of Ice", 6, "Evocation", ["Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "Creates a wall of ice on a solid surface (10-ft hemisphere or ten 10x10-ft panels, 1 ft thick), dealing 10d6 cold damage on creation and leaving a sheet of frigid air that deals 5d6 cold."],
  ["Wall of Thorns", 6, "Conjuration", ["Druid"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "10 minutes", "C", "Creates a wall of tough, pliable, tangled brush bristling with needle-sharp thorns (up to 60 ft long or 20-ft circle), dealing 7d8 piercing/slashing damage on creation and when moving through it."],
  ["Wind Walk", 6, "Transmutation", ["Druid"], ["5e", "5.5e"], "PHB", "1 Minute", "30 feet", "8 hours", "", "Transforms you and up to ten willing creatures you can see within range into gaseous cloud forms with a flying speed of 300 feet and resistance to nonmagical damage."],
  ["Word of Recall", 6, "Conjuration", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "5 feet", "Instantaneous", "", "You and up to five willing creatures within 5 feet of you instantly teleport to a previously designated sanctuary dedicated to your deity."]
];

// Additional Cantrips for Enemy Sheets & Hover Lookups
const RAW_CANTRIPS = [
  ["Prestidigitation", 0, "Transmutation", ["Artificer", "Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "10 feet", "1 hour", "", "A minor magical trick that novices use for practice: create a harmless sensory effect, light/snuff a candle or torch, clean/soil a 1-ft cube object, chill/warm/flavor nonliving material, or create a small trinket/illusory symbol."],
  ["Sacred Flame", 0, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB", "1 Action", "60 feet", "Instantaneous", "", "Flame-like radiance descends on a creature you can see within range. The target must succeed on a Dexterity saving throw or take 2d8 radiant damage (at 8th level), gaining no benefit from cover for this save."],
  ["Word of Radiance", 0, "Evocation", ["Cleric"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "Self (5-ft emanation)", "Instantaneous", "", "Burning radiance erupts from you. Each creature of your choice that you can see within 5 feet of you must succeed on a Constitution saving throw or take 2d6 radiant damage (at 8th level)."],
  ["Guidance", 0, "Divination", ["Artificer", "Cleric", "Druid"], ["5e", "5.5e"], "PHB", "1 Action", "Touch", "1 minute", "C", "You touch one willing creature and choose a skill (5.5e) or ability check (5e); the target adds 1d4 to ability checks using that skill/ability until the spell ends."],
  ["Fire Bolt", 0, "Evocation", ["Artificer", "Sorcerer", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "120 feet", "Instantaneous", "", "You hurl a mote of fire at a creature or object within range. Make a ranged spell attack: on a hit, the target takes 2d10 fire damage (at 8th level)."],
  ["Mage Hand", 0, "Conjuration", ["Artificer", "Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "", "A spectral, floating hand appears at a point you choose within range. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item, or pour the contents out of a vial (up to 10 pounds)."],
  ["Mind Sliver", 0, "Enchantment", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB 2024 / TCE", "1 Action", "60 feet", "1 round", "", "You drive a disorienting spike of psychic energy into the mind of one creature you can see within range. The target must succeed on an Intelligence saving throw or take 2d6 psychic damage (at 8th level) and subtract 1d4 from the next saving throw it makes before the end of your next turn."],
  ["Minor Illusion", 0, "Illusion", ["Bard", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "30 feet", "1 minute", "", "You create a sound or an image of an object within range that lasts for the duration (no larger than a 5-foot cube). Physical interaction reveals it to be an illusion, or a creature can use its Study action (Investigation check vs Spell Save DC) to discern it."],
  ["Chill Touch", 0, "Necromancy", ["Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB", "1 Action", "Touch (5.5e) / 120 ft (5e)", "1 round", "", "Channeling the chill of the grave, make a spell attack: on a hit, the target takes 2d10 (5.5e) or 2d8 (5e) necrotic damage (at 8th level), and it cannot regain Hit Points until the end of your next turn."],
  ["Toll the Dead", 0, "Necromancy", ["Cleric", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB 2024 / XGE", "1 Action", "60 feet", "Instantaneous", "", "Point at one creature and sound a dolorous bell; on a failed Wisdom save, the target takes 2d8 necrotic damage, or 2d12 necrotic damage if it is already missing any of its Hit Points (at 8th level)."],
  ["Thunderclap", 0, "Evocation", ["Artificer", "Bard", "Druid", "Sorcerer", "Warlock", "Wizard"], ["5e", "5.5e"], "PHB / XGE", "1 Action", "Self (5-ft emanation)", "Instantaneous", "", "You create a burst of thunderous sound that can be heard up to 100 feet away. Each creature within 5 feet of you (other than you) must succeed on a Constitution saving throw or take 2d6 thunder damage (at 8th level)."]
];

const SPELLS_DB = RAW_SPELLS.map((s, idx) => ({
  id: idx + 1,
  name: s[0],
  level: s[1],
  school: s[2],
  classes: s[3],
  editions: s[4],
  source: s[5],
  castingTime: s[6],
  range: s[7],
  duration: s[8],
  concentration: s[9].includes("C"),
  ritual: s[9].includes("R"),
  summary: s[10]
}));

const CANTRIPS_DB = RAW_CANTRIPS.map((s, idx) => ({
  id: 1000 + idx,
  name: s[0],
  level: s[1],
  school: s[2],
  classes: s[3],
  editions: s[4],
  source: s[5],
  castingTime: s[6],
  range: s[7],
  duration: s[8],
  concentration: false,
  ritual: false,
  summary: s[10]
}));

const SPELL_LOOKUP = {};
[...SPELLS_DB, ...CANTRIPS_DB].forEach(sp => {
  SPELL_LOOKUP[sp.name.toLowerCase()] = sp;
});

// Comprehensive D&D 5e & 5.5e Conditions, Combat Rules, Masteries & Keywords
const RULES_DB = {
  "grappled": {
    name: "Grappled",
    category: "Condition",
    color: "#ef4444",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Speed 0:</strong> A grappled creature's speed becomes 0, and it can't benefit from any bonus to its speed.",
      "<strong>Attacks Disadvantaged (5.5e):</strong> In 5.5e (2024), the grappled creature has Disadvantage on attack rolls against any target other than the grappler.",
      "<strong>Dragging:</strong> The grappler can drag or carry the grappled creature when moving, but every foot of movement costs 1 extra foot unless the creature is Tiny or two+ sizes smaller.",
      "<strong>Escaping:</strong> The condition ends if the grappler is Incapacitated, if an effect removes the creature from the grappler's reach, or if the creature uses its action to succeed on an Athletics or Acrobatics check (5e) / Strength or Dexterity save (5.5e) against the Escape DC."
    ]
  },
  "prone": {
    name: "Prone",
    category: "Condition",
    color: "#f59e0b",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Movement:</strong> A prone creature's only movement option is to crawl (each foot costs 1 extra foot), unless it stands up.",
      "<strong>Standing Up:</strong> Standing up costs an amount of movement equal to half your speed (cannot stand if speed is 0).",
      "<strong>Own Attacks:</strong> The creature has <strong>Disadvantage</strong> on attack rolls.",
      "<strong>Incoming Attacks:</strong> An attack roll against the creature has <strong>Advantage</strong> if the attacker is within 5 feet of it; otherwise, the attack roll has <strong>Disadvantage</strong>."
    ]
  },
  "dazed": {
    name: "Dazed",
    category: "Special Arena Condition",
    color: "#fb923c",
    editions: "5e / 5.5e Duel Rule",
    bullets: [
      "<strong>Limited Action Economy:</strong> On its turn, a Dazed creature can either move OR take one Action — not both.",
      "<strong>No Bonus Action or Reaction:</strong> A Dazed creature cannot take Bonus Actions or Reactions until the condition ends."
    ]
  },
  "blinded": {
    name: "Blinded",
    category: "Condition",
    color: "#94a3b8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Can't See:</strong> A blinded creature can't see and automatically fails any ability check that requires sight.",
      "<strong>Attack Rolls:</strong> Attack rolls against the creature have <strong>Advantage</strong>, and the creature's own attack rolls have <strong>Disadvantage</strong>."
    ]
  },
  "charmed": {
    name: "Charmed",
    category: "Condition",
    color: "#f472b6",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Can't Harm Charmer:</strong> A charmed creature can't attack the charmer or target the charmer with harmful abilities or magical effects.",
      "<strong>Social Advantage:</strong> The charmer has Advantage on any ability check to interact socially with the creature."
    ]
  },
  "deafened": {
    name: "Deafened",
    category: "Condition",
    color: "#94a3b8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Can't Hear:</strong> A deafened creature can't hear and automatically fails any ability check that requires hearing."
    ]
  },
  "frightened": {
    name: "Frightened",
    category: "Condition",
    color: "#a855f7",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Disadvantage in Sight:</strong> A frightened creature has <strong>Disadvantage</strong> on ability checks and attack rolls while the source of its fear is within line of sight.",
      "<strong>Can't Approach:</strong> The creature can't willingly move closer to the source of its fear."
    ]
  },
  "incapacitated": {
    name: "Incapacitated",
    category: "Condition",
    color: "#e11d48",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>No Actions or Reactions:</strong> An incapacitated creature can't take any Action, Bonus Action, or Reaction.",
      "<strong>Concentration Broken (5.5e):</strong> Being Incapacitated immediately breaks Concentration on any spell, and in 5.5e you cannot speak and have Disadvantage on Initiative."
    ]
  },
  "invisible": {
    name: "Invisible",
    category: "Condition",
    color: "#38bdf8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Unseen:</strong> Impossible to see without magic or a special sense (like Truesight or See Invisibility). Heavily obscured for hiding.",
      "<strong>Attack Rolls:</strong> Attack rolls against the creature have <strong>Disadvantage</strong>, and the creature's attack rolls have <strong>Advantage</strong>.",
      "<strong>Initiative (5.5e):</strong> In 5.5e, an Invisible creature also has Advantage on Initiative rolls."
    ]
  },
  "paralyzed": {
    name: "Paralyzed",
    category: "Condition",
    color: "#dc2626",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Incapacitated & Frozen:</strong> A paralyzed creature is Incapacitated (no actions/reactions), has Speed 0, and can't move or speak.",
      "<strong>Failed Saves:</strong> Automatically fails Strength and Dexterity saving throws.",
      "<strong>Incoming Attacks:</strong> Attack rolls against the creature have <strong>Advantage</strong>.",
      "<strong>Auto-Crit in Close Range:</strong> Any attack that hits the creature is a <strong>Critical Hit</strong> if the attacker is within 5 feet of it."
    ]
  },
  "petrified": {
    name: "Petrified",
    category: "Condition",
    color: "#78716c",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Turned to Stone:</strong> Transformed, along with nonmagical gear, into a solid inanimate substance (weight increases by 10x). Incapacitated, can't move or speak, unaware of surroundings.",
      "<strong>Attacks & Saves:</strong> Attacks against it have Advantage; automatically fails STR and DEX saves.",
      "<strong>All Damage Resistance:</strong> Has Resistance to all damage and is immune to poison and disease."
    ]
  },
  "poisoned": {
    name: "Poisoned",
    category: "Condition",
    color: "#22c55e",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Weakened Strikes & Efforts:</strong> A poisoned creature has <strong>Disadvantage</strong> on attack rolls and ability checks."
    ]
  },
  "restrained": {
    name: "Restrained",
    category: "Condition",
    color: "#f97316",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Speed 0:</strong> A restrained creature's speed becomes 0, and it can't benefit from any bonus to its speed.",
      "<strong>Attack Rolls:</strong> Attack rolls against the creature have <strong>Advantage</strong>, and the creature's attack rolls have <strong>Disadvantage</strong>.",
      "<strong>Dexterity Saves:</strong> The creature has <strong>Disadvantage</strong> on Dexterity saving throws."
    ]
  },
  "stunned": {
    name: "Stunned",
    category: "Condition",
    color: "#eab308",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Incapacitated:</strong> A stunned creature is Incapacitated (no actions, bonus actions, or reactions), can't move (5e), and can speak only falteringly.",
      "<strong>Failed Saves:</strong> Automatically fails Strength and Dexterity saving throws.",
      "<strong>Incoming Attacks:</strong> Attack rolls against the creature have <strong>Advantage</strong>."
    ]
  },
  "unconscious": {
    name: "Unconscious",
    category: "Condition",
    color: "#ef4444",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Helpless & Prone:</strong> Incapacitated, can't move or speak, unaware of surroundings, drops whatever it's holding, and falls <strong>Prone</strong>.",
      "<strong>Saves & Attacks:</strong> Automatically fails STR and DEX saves; attack rolls against it have <strong>Advantage</strong>.",
      "<strong>Auto-Crit:</strong> Any attack that hits the creature is a <strong>Critical Hit</strong> if the attacker is within 5 feet of it."
    ]
  },
  "exhaustion": {
    name: "Exhaustion",
    category: "Condition",
    color: "#b91c1c",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>5.5e (2024) Rule:</strong> Cumulative levels 1–6. Subtract <strong>2 × Exhaustion level</strong> from all d20 Tests (attacks, checks, saves) and Spell Save DCs, and reduce Speed by <strong>5 × Exhaustion level</strong> ft. Death at level 6.",
      "<strong>5e (2014) Rule:</strong> L1: Disadv. on checks · L2: Speed halved · L3: Disadv. on attacks/saves · L4: Max HP halved · L5: Speed 0 · L6: Death."
    ]
  },
  "opportunity attack": {
    name: "Opportunity Attack",
    category: "Combat Rule",
    color: "#38bdf8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Trigger:</strong> When a hostile creature that you can see moves out of your reach using its movement, action, or reaction.",
      "<strong>Cost:</strong> Uses your <strong>Reaction</strong> to make one melee attack against the provoking creature right before it leaves your reach.",
      "<strong>Avoiding:</strong> Taking the Disengage action, teleporting, or being pushed/moved without using your movement/action/reaction does NOT provoke Opportunity Attacks."
    ]
  },
  "concentration": {
    name: "Concentration",
    category: "Spellcasting Rule",
    color: "#ffbe55",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>One at a Time:</strong> You lose concentration on a spell if you cast another spell that requires concentration.",
      "<strong>Taking Damage:</strong> Whenever you take damage while concentrating, you must make a <strong>Constitution saving throw</strong> with a DC equal to <strong>10 or half the damage taken</strong> (whichever is higher, max DC 30 in 5.5e).",
      "<strong>Incapacitated / Death:</strong> You automatically lose concentration if you are Incapacitated or die."
    ]
  },
  "advantage": {
    name: "Advantage",
    category: "Core Mechanic",
    color: "#4ade80",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Roll 2d20, Take Higher:</strong> Roll two d20s for the attack roll, ability check, or saving throw and use the higher result.",
      "<strong>Canceling:</strong> If circumstances cause a roll to have both Advantage and Disadvantage, they cancel each other out (even if there are multiple sources of one)."
    ]
  },
  "disadvantage": {
    name: "Disadvantage",
    category: "Core Mechanic",
    color: "#f87171",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Roll 2d20, Take Lower:</strong> Roll two d20s for the attack roll, ability check, or saving throw and use the lower result.",
      "<strong>Canceling:</strong> Cancels out with any source of Advantage into a single normal d20 roll."
    ]
  },
  "evasion": {
    name: "Evasion",
    category: "Defensive Trait",
    color: "#38bdf8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Zero Damage on Success:</strong> When subjected to an effect that allows a Dexterity saving throw to take only half damage, you instead take <strong>no damage</strong> if you succeed on the saving throw, and only <strong>half damage</strong> if you fail."
    ]
  },
  "nick": {
    name: "Nick (Weapon Mastery)",
    category: "5.5e Weapon Mastery",
    color: "#38bdf8",
    editions: "5.5e (2024 PHB)",
    bullets: [
      "<strong>Free Off-Hand Attack:</strong> When you make the extra attack of the Light weapon property, you can make it as part of the Attack action instead of as a Bonus Action (once per turn), freeing up your Bonus Action!"
    ]
  },
  "vex": {
    name: "Vex (Weapon Mastery)",
    category: "5.5e Weapon Mastery",
    color: "#38bdf8",
    editions: "5.5e (2024 PHB)",
    bullets: [
      "<strong>Chain Advantage:</strong> If you hit a creature with this weapon and deal damage to it, you have <strong>Advantage</strong> on your next attack roll against that creature before the end of your next turn."
    ]
  },
  "subtle spell": {
    name: "Subtle Spell (Metamagic)",
    category: "Sorcerer Metamagic",
    color: "#ec4899",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Silent & Still Casting (1 Sorcery Point):</strong> When you cast a spell, you can cast it without any Verbal, Somatic, or Material components (except materials that are consumed or have a specified cost). Because there are no perceivable components, it cannot be Counterspelled!"
    ]
  },
  "temporary hit points": {
    name: "Temporary Hit Points",
    category: "Combat Rule",
    color: "#6ee7b7",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Damage Buffer:</strong> Temporary HP absorb damage first before your real HP is reduced.",
      "<strong>Do Not Stack:</strong> Temporary HP from different sources don't add together; you choose whether to keep your existing Temp HP or take the new amount."
    ]
  },
  "difficult terrain": {
    name: "Difficult Terrain",
    category: "Movement Rule",
    color: "#d97706",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Half Speed Movement:</strong> Every 1 foot of movement in difficult terrain costs <strong>1 extra foot</strong> of speed (2 feet total per foot moved)."
    ]
  },
  "recharge 5–6": {
    name: "Recharge 5–6",
    category: "Monster / Rival Rule",
    color: "#e2b857",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Start-of-Turn d6 Roll:</strong> Once this ability is used, at the start of each of the character's turns, roll a <strong>d6</strong>. If the roll is a <strong>5 or 6</strong>, the ability recharges and can be used again immediately!"
    ]
  },
  "hover": {
    name: "Hover",
    category: "Movement Trait",
    color: "#c084fc",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Cannot Be Knocked Out of the Sky:</strong> A flying creature that can Hover stays aloft even if it is knocked Prone, has its flying speed reduced to 0, or is otherwise deprived of the ability to move."
    ]
  },
  "darkvision": {
    name: "Darkvision",
    category: "Sense",
    color: "#818cf8",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>See in the Dark:</strong> Within the specified range, the creature can see in Dim Light as if it were Bright Light and in Darkness as if it were Dim Light (discerning colors in darkness only as shades of gray)."
    ]
  },
  "truesight": {
    name: "Truesight",
    category: "Special Sense",
    color: "#facc15",
    editions: "5e & 5.5e",
    bullets: [
      "<strong>Pierces All Deception:</strong> Sees in normal and magical darkness, sees Invisible creatures and objects, automatically detects visual illusions and succeeds on saves against them, perceives the original form of shapechangers, and sees into the Ethereal Plane."
    ]
  }
};

// Map canonical D&D condition & combat rule forms (excluding noisy plain-English verbs/adjectives like "blind", "blinding", "charm", "stunning", "poisons")
const RULE_ALIASES = {
  "grappled": "grappled",
  "prone": "prone",
  "dazed": "dazed",
  "blinded": "blinded",
  "charmed": "charmed",
  "deafened": "deafened",
  "frightened": "frightened",
  "incapacitated": "incapacitated",
  "invisible": "invisible",
  "invisibility": "invisible",
  "paralyzed": "paralyzed",
  "petrified": "petrified",
  "poisoned": "poisoned",
  "restrained": "restrained",
  "stunned": "stunned",
  "unconscious": "unconscious",
  "exhaustion": "exhaustion",
  "opportunity attacks": "opportunity attack",
  "opportunity attack": "opportunity attack",
  "concentration": "concentration",
  "concentrating": "concentration",
  "advantage": "advantage",
  "disadvantage": "disadvantage",
  "evasion": "evasion",
  "nick": "nick",
  "vex": "vex",
  "subtle spell": "subtle spell",
  "temporary hit points": "temporary hit points",
  "temp hp": "temporary hit points",
  "difficult terrain": "difficult terrain",
  "recharge 5–6": "recharge 5–6",
  "hover": "hover",
  "darkvision": "darkvision",
  "truesight": "truesight"
};

// Multi-word or unmistakable D&D mechanical terms that rarely collide with normal narrative prose
const ALWAYS_MECHANICAL_RULES = new Set([
  "opportunity attack",
  "opportunity attacks",
  "temporary hit points",
  "temp hp",
  "difficult terrain",
  "subtle spell",
  "recharge 5–6",
  "darkvision",
  "truesight"
]);

// Single-word spell names that are also common English words/names — only link in spellcasting or stat-block context
const AMBIGUOUS_SINGLE_WORD_SPELLS = new Set([
  "aid", "alarm", "antagonize", "augury", "awaken", "bane", "barkskin", "befuddlement",
  "bless", "blight", "blink", "blur", "catapult", "catnap", "ceremony", "clone", "command",
  "commune", "compulsion", "confusion", "contagion", "contingency", "creation", "darkness",
  "darkvision", "daylight", "disintegrate", "divination", "dream", "earthquake", "entangle",
  "enthrall", "eyebite", "fear", "fly", "forbiddance", "foresight", "friends", "gate",
  "geas", "grease", "guidance", "hallow", "harm", "haste", "heal", "heroism", "hex",
  "identify", "imprisonment", "invisibility", "jump", "knock", "levitate", "light", "maze",
  "mending", "message", "mirage", "mislead", "nondetection", "polymorph", "reincarnate",
  "resurrection", "sanctuary", "scatter", "scrying", "seeming", "sending", "shatter",
  "shield", "silence", "sleep", "slow", "snare", "suggestion", "sunbeam", "telekinesis",
  "teleport", "tongues", "web", "weird", "wish"
]);

const SPELL_CONTEXT_RE = /\b(cast|casts|casting|spell|spells|cantrip|scroll|ritual|magical|magic|blessing|lethargy|recipe|ring of|wand|staff|charges?|concentration|counterspell|upcast|dropped|dropping|buff|buffing|omen|stored|bracers|seed|grimoire|book|save|dc\s*\d+|silt|orb|ray|smite|fireball|aura|ward|at will|long rest|short rest|action|bonus action|reaction|level|slot|using|with|under|via|from|tome|scrolls?)\b/i;
const MECHANICS_CONTEXT_RE = /\b(dc\s*\d+|saving throw|saves?|attack rolls?|hit points?|\bhp\b|\bac\b|\d+d\d+|condition|bonus action|reaction|concentration|cantrip|spell\s*slot|charges?|long rest|short rest|proficiency|resistance|immunity|properties|mastery|automatically fail|disadvantage|advantage on|until the end of|start of (?:its|your|their) turn|0 hp|zero hit points|spellcasting|melee attack|weapon attack|ranged attack|unarmed strike|action economy|combat)\b/i;
const MECHANICAL_SECTION_RE = /(magic items|character sheet|stats|combat|house rules|stat block|abilities|actions|mechanics|traits|spells|equipment)/i;

function getEnclosingSectionTitle(el) {
  let cur = el;
  while (cur && cur !== document.body) {
    if (cur.classList && (cur.classList.contains("wiki-section-panel") || cur.classList.contains("stat-block") || cur.classList.contains("item-card"))) {
      const h = cur.querySelector("h2, h3");
      if (h) return h.textContent || "";
    }
    let prev = cur.previousElementSibling;
    while (prev) {
      if (/^H[12]$/.test(prev.tagName)) return prev.textContent || "";
      prev = prev.previousElementSibling;
    }
    cur = cur.parentElement;
  }
  return "";
}

function isInMechanicalArea(el, rootEl) {
  if (!el) return false;
  if (el.closest(".stat-block, .item-card, .combat-rule-card, .spell-list, .mechanics-block")) return true;
  const h1 = rootEl ? rootEl.querySelector("h1") : null;
  if (h1 && /combat action economy|house rules|stat block|spellbook/i.test(h1.textContent || "")) return true;
  const sec = getEnclosingSectionTitle(el);
  return MECHANICAL_SECTION_RE.test(sec);
}

function getLocalContextAroundEl(el, radius = 90) {
  const block = el.closest("p, li, td, th, dd, blockquote, div") || el.parentElement;
  if (!block) return "";
  const full = block.textContent || "";
  const target = el.textContent || "";
  const idx = full.indexOf(target);
  if (idx === -1) return full.slice(0, radius * 2);
  return full.slice(Math.max(0, idx - radius), Math.min(full.length, idx + target.length + radius));
}

function getSentenceAtOffset(text, idx, len) {
  let start = idx;
  while (start > 0 && !/[.!?\n]/.test(text[start - 1])) start--;
  let end = idx + len;
  while (end < text.length && !/[.!?\n]/.test(text[end])) end++;
  return text.slice(start, end);
}

function getRuleByName(name) {
  if (!name) return null;
  const key = name.trim().toLowerCase();
  const canonical = RULE_ALIASES[key] || key;
  return RULES_DB[canonical] || null;
}

// Automatically wraps conditions, spells, and rule keywords in hoverable spans — strictly context-aware!
function autoLinkRulesInElement(rootEl) {
  if (!rootEl) return;

  // 1. Auto-link spell names inside <em> or <i> tags (only when genuinely used as a spell!)
  rootEl.querySelectorAll("em, i").forEach(emEl => {
    if (emEl.closest("[data-spell], button, a, h1, h2")) return;
    const raw = (emEl.textContent || "").trim();
    if (!raw) return;
    // Skip quoted dialogue / prose emphasis sentences (not spell names or spell lists)
    if (/[“”"!?]/.test(raw) || raw.endsWith(".")) return;
    const wordCount = raw.split(/\s+/).length;
    if (wordCount > 6 && !/[,\/]/.test(raw)) return;

    const mechArea = isInMechanicalArea(emEl, rootEl);
    const localCtx = getLocalContextAroundEl(emEl, 95);
    const hasSpellCtx = mechArea || SPELL_CONTEXT_RE.test(localCtx);

    const parts = (emEl.textContent || "").split(/(\s*,\s*|\s+or\s+|\s*\/\s*)/i);
    let matchedAny = false;
    const frag = document.createDocumentFragment();
    parts.forEach(part => {
      const cleaned = part.replace(/\s*\([^)]*\)\s*/g, "").trim();
      const sp = getSpellByName(cleaned);
      if (sp) {
        const lower = sp.name.toLowerCase();
        // Never match "Hex" when referring to Malcolm Hex / Bartholomew Muselhex
        if (lower === "hex" && /\b(malcolm|bartholomew|muselhex)\s+hex\b/i.test(localCtx)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        // Ambiguous single-word spells require spellcasting or mechanical context
        if (AMBIGUOUS_SINGLE_WORD_SPELLS.has(lower) && !hasSpellCtx) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        matchedAny = true;
        const span = document.createElement("span");
        span.className = "spell-hover";
        span.setAttribute("data-spell", sp.name);
        span.textContent = part;
        frag.appendChild(span);
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    });
    if (matchedAny) {
      emEl.innerHTML = "";
      emEl.appendChild(frag);
    }
  });

  // 2. Context-aware D&D condition & combat rule hover linking
  const terms = Object.keys(RULE_ALIASES).sort((a, b) => b.length - a.length);
  const escaped = terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`\\b(${escaped.join("|")})\\b`, "gi");

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (
        parent.closest("[data-spell], [data-rule], .lore-term-hover, a, script, style, button, select, option, h1, h2, h3, .char-name, blockquote")
      ) {
        return NodeFilter.FILTER_REJECT;
      }
      regex.lastIndex = 0;
      return regex.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  const textNodes = [];
  while (walker.nextNode()) {
    textNodes.push(walker.currentNode);
  }

  textNodes.forEach(textNode => {
    const text = textNode.nodeValue;
    const parent = textNode.parentElement;
    if (!parent) return;
    const mechArea = isInMechanicalArea(parent, rootEl);
    const blockText = (parent.closest("p, li, td, th, dd") || parent).textContent || text;

    regex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;
    let changed = false;

    while ((match = regex.exec(text)) !== null) {
      const matchedText = match[0];
      const lower = matchedText.toLowerCase();
      const beforeChar = match.index > 0 ? text[match.index - 1] : "";
      const afterChar = (match.index + matchedText.length < text.length) ? text[match.index + matchedText.length] : "";

      // Never match inside hyphenated compounds (e.g., "sun-blinded", "accident-prone")
      if (beforeChar === "-" || beforeChar === "–" || afterChar === "-" || afterChar === "–") {
        continue;
      }

      // Require mechanical section OR D&D mechanics cue in the same sentence for ambiguous single-word conditions/rules
      if (!mechArea && !ALWAYS_MECHANICAL_RULES.has(lower)) {
        const sentence = getSentenceAtOffset(blockText, Math.max(0, blockText.indexOf(matchedText)), matchedText.length);
        if (!MECHANICS_CONTEXT_RE.test(sentence)) {
          continue;
        }
      }

      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const canonical = RULE_ALIASES[lower];
      const span = document.createElement("span");
      span.className = "rule-hover";
      span.setAttribute("data-rule", canonical);
      span.textContent = matchedText;
      frag.appendChild(span);
      lastIdx = regex.lastIndex;
      changed = true;
    }

    if (changed) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
  });
}

const TOOLTIP_SCHOOL_COLORS = {
  Abjuration: "#4da6ff",
  Conjuration: "#f5a623",
  Divination: "#99ccff",
  Enchantment: "#ff80bf",
  Evocation: "#ff5c5c",
  Illusion: "#b380ff",
  Necromancy: "#70db70",
  Transmutation: "#ffad33"
};

function getSpellByName(name) {
  if (!name) return null;
  return SPELL_LOOKUP[name.trim().toLowerCase()] || null;
}

// Injects and powers the universal floating spell hover popup
function initSpellHoverPopups() {
  if (document.getElementById("global-spell-tooltip")) return;

  const style = document.createElement("style");
  style.textContent = `
    .spell-hover {
      display: inline-block;
      color: #e6be68;
      background: rgba(230, 190, 104, 0.12);
      border: 1px solid rgba(230, 190, 104, 0.35);
      border-radius: 6px;
      padding: 1px 8px;
      margin: 2px 2px;
      font-style: normal;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
      position: relative;
    }
    .spell-hover:hover {
      background: rgba(230, 190, 104, 0.28);
      border-color: #e6be68;
      color: #ffffff;
      transform: translateY(-1px);
      box-shadow: 0 3px 10px rgba(230, 190, 104, 0.25);
    }
    .rule-hover {
      color: #67e8f9;
      border-bottom: 1.5px dotted rgba(103, 232, 249, 0.65);
      font-weight: 600;
      cursor: help;
      transition: all 0.14s ease;
      padding: 0 2px;
      border-radius: 4px;
    }
    .rule-hover:hover {
      color: #ffffff;
      background: rgba(56, 189, 248, 0.22);
      border-bottom-color: #38bdf8;
    }
    .tt-rule-bullets {
      list-style: none;
      padding: 0;
      margin: 8px 0 10px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      font-size: 0.85rem;
      color: #e2e6f3;
    }
    .tt-rule-bullets li {
      position: relative;
      padding-left: 14px;
    }
    .tt-rule-bullets li::before {
      content: "•";
      position: absolute;
      left: 0;
      color: var(--tt-school-color, #38bdf8);
      font-weight: 900;
    }
    .tt-rule-bullets strong {
      color: #ffffff;
    }
    #global-spell-tooltip {
      position: fixed;
      z-index: 9999;
      width: 360px;
      max-width: calc(100vw - 24px);
      background: #121624;
      border: 1px solid #c9a24d;
      border-top: 4px solid var(--tt-school-color, #c9a24d);
      border-radius: 12px;
      padding: 16px;
      color: #f2efe9;
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.75), 0 0 20px rgba(201, 162, 77, 0.2);
      pointer-events: none;
      opacity: 0;
      transform: translateY(6px) scale(0.98);
      transition: opacity 0.14s ease, transform 0.14s ease;
      font-family: 'Segoe UI', system-ui, sans-serif;
      line-height: 1.45;
    }
    #global-spell-tooltip.visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    .tt-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
      margin-bottom: 6px;
    }
    .tt-title {
      font-family: Georgia, serif;
      font-size: 1.2rem;
      font-weight: 700;
      color: #ffffff;
    }
    .tt-level-badge {
      background: rgba(230, 190, 104, 0.18);
      color: #e6be68;
      border: 1px solid rgba(230, 190, 104, 0.4);
      font-size: 0.72rem;
      font-weight: 800;
      padding: 2px 8px;
      border-radius: 999px;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .tt-subline {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 0.8rem;
      margin-bottom: 10px;
    }
    .tt-school {
      font-weight: 700;
      color: var(--tt-school-color, #e6be68);
    }
    .tt-tag {
      font-size: 0.68rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .tt-tag.conc {
      background: rgba(245, 166, 35, 0.2);
      color: #ffbe55;
      border: 1px solid rgba(245, 166, 35, 0.4);
    }
    .tt-tag.ritual {
      background: rgba(153, 204, 255, 0.18);
      color: #99ccff;
      border: 1px solid rgba(153, 204, 255, 0.4);
    }
    .tt-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-radius: 8px;
      padding: 7px 9px;
      margin-bottom: 10px;
      font-size: 0.76rem;
    }
    .tt-grid span {
      display: block;
      font-size: 0.65rem;
      text-transform: uppercase;
      color: #9aa3bd;
    }
    .tt-grid strong {
      color: #ffffff;
    }
    .tt-desc {
      font-size: 0.88rem;
      color: #e2e6f3;
      margin-bottom: 10px;
    }
    .tt-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.72rem;
      color: #9aa3bd;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding-top: 7px;
    }
  `;
  document.head.appendChild(style);

  const tooltip = document.createElement("div");
  tooltip.id = "global-spell-tooltip";
  document.body.appendChild(tooltip);

  function renderTooltipContent(spell) {
    const schoolColor = TOOLTIP_SCHOOL_COLORS[spell.school] || "#e6be68";
    tooltip.style.setProperty("--tt-school-color", schoolColor);
    const lvlLabel = spell.level === 0 ? "Cantrip" : `Level ${spell.level}`;
    const concHtml = spell.concentration ? `<span class="tt-tag conc">Concentration</span>` : "";
    const ritHtml = spell.ritual ? `<span class="tt-tag ritual">Ritual</span>` : "";

    tooltip.innerHTML = `
      <div class="tt-header">
        <div class="tt-title">${spell.name}</div>
        <span class="tt-level-badge">${lvlLabel}</span>
      </div>
      <div class="tt-subline">
        <span class="tt-school">${spell.school}</span>
        ${concHtml}
        ${ritHtml}
      </div>
      <div class="tt-grid">
        <div><span>Casting Time</span><strong>${spell.castingTime}</strong></div>
        <div><span>Range</span><strong>${spell.range}</strong></div>
        <div><span>Duration</span><strong>${spell.duration}</strong></div>
      </div>
      <div class="tt-desc">${spell.summary}</div>
      <div class="tt-footer">
        <span>Classes: ${spell.classes.join(", ")}</span>
        <span style="color:#e6be68; font-weight:700;">${spell.editions.join(" / ")} (${spell.source})</span>
      </div>
    `;
  }

  function renderRuleTooltipContent(rule) {
    const color = rule.color || "#38bdf8";
    tooltip.style.setProperty("--tt-school-color", color);
    const bulletsHtml = rule.bullets.map(b => `<li>${b}</li>`).join("");

    tooltip.innerHTML = `
      <div class="tt-header">
        <div class="tt-title">${rule.name}</div>
        <span class="tt-level-badge" style="color:${color}; border-color:${color}; background:rgba(56,189,248,0.12);">${rule.category}</span>
      </div>
      <ul class="tt-rule-bullets">
        ${bulletsHtml}
      </ul>
      <div class="tt-footer">
        <span>D&amp;D Status / Combat Reference</span>
        <span style="color:${color}; font-weight:700;">${rule.editions}</span>
      </div>
    `;
  }

  function positionTooltip(clientX, clientY) {
    const pad = 16;
    const rect = tooltip.getBoundingClientRect();
    let x = clientX + 18;
    let y = clientY + 18;

    if (x + rect.width + pad > window.innerWidth) {
      x = clientX - rect.width - 18;
    }
    if (x < pad) x = pad;

    if (y + rect.height + pad > window.innerHeight) {
      y = clientY - rect.height - 14;
    }
    if (y < pad) y = pad;

    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  document.addEventListener("mouseover", e => {
    const target = e.target.closest("[data-spell], [data-rule]");
    if (!target) return;

    if (target.hasAttribute("data-spell")) {
      const spellName = target.getAttribute("data-spell");
      const spell = getSpellByName(spellName);
      if (!spell) return;
      renderTooltipContent(spell);
    } else if (target.hasAttribute("data-rule")) {
      const ruleName = target.getAttribute("data-rule");
      const rule = getRuleByName(ruleName);
      if (!rule) return;
      renderRuleTooltipContent(rule);
    }

    tooltip.classList.add("visible");
    positionTooltip(e.clientX, e.clientY);
  });

  document.addEventListener("mousemove", e => {
    if (!tooltip.classList.contains("visible")) return;
    positionTooltip(e.clientX, e.clientY);
  });

  document.addEventListener("mouseout", e => {
    const target = e.target.closest("[data-spell], [data-rule]");
    if (!target) return;
    const related = e.relatedTarget ? e.relatedTarget.closest("[data-spell], [data-rule]") : null;
    if (related !== target) {
      tooltip.classList.remove("visible");
    }
  });

  autoLinkRulesInElement(document.body);
}

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", initSpellHoverPopups);
}


if (typeof window !== 'undefined') {
  window.linkConditionsAndRules = autoLinkRulesInElement;
}
