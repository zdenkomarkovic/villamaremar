import { defineType, defineField } from 'sanity'

export const pricing = defineType({
  name: 'cenovnik',
  title: 'Cenovnik – Cene',
  type: 'document',
  icon: () => '💶',
  fields: [
    defineField({ name: 'r1low',  title: 'DBL · Veliki balkon, direktan pogled na more  [1.6. – 30.6. / 1.9. – 30.9.]', type: 'string' }),
    defineField({ name: 'r1high', title: 'DBL · Veliki balkon, direktan pogled na more  [1.7. – 31.8.]', type: 'string' }),
    defineField({ name: 'r2low',  title: 'DBL superior · Bočni balkon i bočni pogled na more  [1.6. – 30.6. / 1.9. – 30.9.]', type: 'string' }),
    defineField({ name: 'r2high', title: 'DBL superior · Bočni balkon i bočni pogled na more  [1.7. – 31.8.]', type: 'string' }),
    defineField({ name: 'r3low',  title: 'DBL standard · Bočni balkon i bočni pogled na more  [1.6. – 30.6. / 1.9. – 30.9.]', type: 'string' }),
    defineField({ name: 'r3high', title: 'DBL standard · Bočni balkon i bočni pogled na more  [1.7. – 31.8.]', type: 'string' }),
    defineField({ name: 'r4low',  title: 'DBL · Bez balkona  [1.6. – 30.6. / 1.9. – 30.9.]', type: 'string' }),
    defineField({ name: 'r4high', title: 'DBL · Bez balkona  [1.7. – 31.8.]', type: 'string' }),
    defineField({ name: 'r5low',  title: '2+1 · Bez balkona  [1.6. – 30.6. / 1.9. – 30.9.]', type: 'string' }),
    defineField({ name: 'r5high', title: '2+1 · Bez balkona  [1.7. – 31.8.]', type: 'string' }),
  ],
  preview: {
    prepare() {
      return { title: 'Cenovnik 2027' }
    },
  },
})
