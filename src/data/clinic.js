// เคาน์เตอร์/จุดบริการ และแพทย์ (mock)
export const counters = [
  { id: 'opd-med', name: 'OPD อายุรกรรม', room: 'ห้อง 101' },
  { id: 'opd-sur', name: 'OPD ศัลยกรรม', room: 'ห้อง 102' },
  { id: 'opd-ped', name: 'OPD กุมารเวชกรรม', room: 'ห้อง 103' },
  { id: 'er', name: 'ห้องฉุกเฉิน (ER)', room: 'อาคาร A' },
  { id: 'dental', name: 'ทันตกรรม', room: 'ห้อง 201' },
]

export const doctors = [
  { id: 'd1', name: 'นพ.ธนพล ศรีสุข', counterId: 'opd-med' },
  { id: 'd2', name: 'พญ.กมลชนก แก้วมณี', counterId: 'opd-med' },
  { id: 'd3', name: 'นพ.วีรยุทธ ทองดี', counterId: 'opd-sur' },
  { id: 'd4', name: 'พญ.ปิยะนุช รักษ์ดี', counterId: 'opd-ped' },
  { id: 'd5', name: 'นพ.อนุชา บุญมา', counterId: 'er' },
  { id: 'd6', name: 'ทพญ.ศิริพร ฟันสวย', counterId: 'dental' },
]
