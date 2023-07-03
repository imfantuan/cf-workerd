export default {
  async test(ctrl, env, ctx) {
    env.aebinding.writeDataPoint({
      'blobs': ["TestBlob"],
      'doubles': [25],
      'indexes': ["testindex"],
    });

    return new Response("Hello world");
  }, 
}
