export async function GET() {
  const solar = Number((Math.random() * 10).toFixed(2));
  const usage = Number((Math.random() * 8).toFixed(2));

  const batteryBase = 60;
  const battery = Math.max(
    0,
    Math.min(100, batteryBase + (Math.random() * 20 - 10))
  );

  return Response.json({
    solar,
    usage,
    battery: Math.round(battery),

    clusters: [
      {
        id: "A",
        homes: 5,
        battery: Math.round(50 + Math.random() * 30),
      },
      {
        id: "B",
        homes: 10,
        battery: Math.round(40 + Math.random() * 40),
      },
      {
        id: "C",
        homes: 15,
        battery: Math.round(30 + Math.random() * 50),
      },
    ],

    economy: {
      activityIndex: Math.round(Math.random() * 100),
      activeBusinesses: Math.round(Math.random() * 30),
    },
  });
}