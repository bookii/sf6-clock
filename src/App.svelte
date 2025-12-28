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
  <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-fit pl-[1.8vw] pr-[2.3vw] pt-[0.48vw] pb-[0.02vw] bg-gray-950/40 bg-clock">
    <div>
      <div class="grid grid-flow-col grid-rows-2 gap-x-[0.4vw]">
        <div class="col-span-1 row-span-1 text-white text-[0.85vw]/none font-semibold flex items-center translate-y-[0.06vw] translate-x-[0.01vw] justify-center">
          {dayOfWeek}
        </div>
        <div class="col-span-1 row-span-1 text-white text-[1.1vw]/none font-semibold flex items-center -translate-y-[0.2vw] justify-center">
          {month.toString().padStart(2, '0')}/{day.toString().padStart(2, '0')}
        </div>
        <div class="row-span-2 text-white text-[2.6vw]/none font-semibold flex items-center">
          {hours.toString().padStart(2, '0')}
          <span class="text-[2.4vw]/none px-[0.05vw] -translate-y-[0.2vw] inline-block">:</span>
          {minutes.toString().padStart(2, '0')}
        </div>
      </div>
    </div>
  </div>
</div>
</main>

<style>
.bg-clock {
  clip-path: polygon(17% 0%, 83% 0%, 100% 100%, 0% 100%);
}
</style>