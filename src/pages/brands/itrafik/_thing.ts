import type { Thing } from '../../../shelf'
import picture from './_media/car.webp'

export default {
  name: 'iTRAFIK',
  line: 'Tells car owners in Sweden when the car is due for inspection, and finds a time.',
  order: 3,
  color: '#1f5677',
  ink: '#fff',
  picture,
} satisfies Thing
