import { postsControllerGetPosts } from "@/shared/api/generated";
import { Posts } from "@/shared/Types/general.type";

/**
 * The Target defines the domain-specific interface used by the client code.
 */
class Target {
  public request(): string {
    return "Target: The default target's behavior.";
  }
}

/**
 * The Adaptee contains some useful behavior, but its interface is incompatible
 * with the existing client code. The Adaptee needs some adaptation before the
 * client code can use it.
 */
class Adaptee {
  public specificRequest(): string {
    return ".eetpadA eht fo roivaheb laicepS";
  }
}

/**
 * The Adapter makes the Adaptee's interface compatible with the Target's
 * interface.
 */
class Adapter extends Target {
  private adaptee: Adaptee;

  constructor(adaptee: Adaptee) {
    super();
    this.adaptee = adaptee;
  }

  public request(): string {
    const result = this.adaptee.specificRequest().split("").reverse().join("");
    return `Adapter: (TRANSLATED) ${result}`;
  }
}

/**
 * The client code supports all classes that follow the Target interface.
 */
function clientCode(target: Target) {
  console.log(target.request());
}

console.log("Client: I can work just fine with the Target objects:");
const target = new Target();
clientCode(target);

console.log("");

const adaptee = new Adaptee();
console.log(
  "Client: The Adaptee class has a weird interface. See, I don't understand it:",
);
console.log(`Adaptee: ${adaptee.specificRequest()}`);

console.log("");

console.log("Client: But I can work with it via the Adapter:");
const adapter = new Adapter(adaptee);
clientCode(adapter);

// ==================================================================== My Code

class FirstPosts {
  public async getFirstFourPosts(): Promise<Posts[]> {
    const data = await postsControllerGetPosts();
    return data.data;
  }
}

class MorePosts {
  public async getMorePosts(): Promise<Posts[]> {
    const moreData = await postsControllerGetPosts({

    });
    return moreData.data;
  }
}

class PostAdapter extends FirstPosts {
  private _adaptee: MorePosts;
  constructor(adaptee: MorePosts) {
    super();
    this._adaptee = adaptee;
  }

  public async requestAdapter(): Promise<Posts[]> {
    const result = await this._adaptee.getMorePosts();
    return result;
  }
}
