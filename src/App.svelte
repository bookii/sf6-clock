<script lang="ts">
let date: Date = $state(new Date());
let dayOfWeek = $derived(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][date.getDay()]);
let month = $derived(date.getMonth() + 1);
let day = $derived(date.getDate());
let hours = $derived(date.getHours());
let minutes = $derived(date.getMinutes());
setInterval(async() => {
  date = new Date();
}, 1000);
</script>

<main>
  <div class="relative w-screen h-screen">
  <div 
    class="absolute bottom-0 left-1/2 w-fit pl-[1.65vw] pr-[2.25vw] pt-[0.36vw] pb-[0.04vw] bg-gray-950/65 bg-clock" 
    style="transform: translateX(-50%);"
  >
    <div>
      <div class="grid grid-flow-col grid-rows-2 gap-x-[0.4vw]">
        <div  
          class="col-span-1 row-span-1 text-white/98 text-[0.85vw]/none font-semibold flex items-center justify-center" 
          style="transform: translate(0.01vw, 0.09vw);"
        >
          {dayOfWeek}
        </div>
        <div
          class="col-span-1 row-span-1 text-white/98 text-[1.05vw]/none font-semibold flex items-center justify-center" 
          style="transform: translateY(-0.13vw);"
        >
          {month.toString().padStart(2, '0')}
          <span class="px-[0.02vw]">/</span>
          {day.toString().padStart(2, '0')}
        </div>
        <div class="row-span-2 text-white/98 text-[2.4vw]/none font-semibold flex items-center">
          {hours.toString().padStart(2, '0')}
          <span class="text-[2.2vw]/none px-[0.15vw]" style="transform: translateY(-0.12vw);">:</span>
          {minutes.toString().padStart(2, '0')}
        </div>
      </div>
    </div>
  </div>
</div>
</main>

<style>
.bg-clock {
  clip-path: polygon(15.6% 0%, 84.4% 0%, 100% 100%, 0% 100%);
}
</style>