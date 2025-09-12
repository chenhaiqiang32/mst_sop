import Vue from 'vue'
import End from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerEnd(lf) {
  lf.register('end', ({ HtmlNode, HtmlNodeModel }) => {
    class EndNode extends HtmlNode {
      setHtml(rootEl) {
            const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(End, {
              props: {
                ...properties,
                 id: model.id
              },
              on: {
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class EndNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }

      getConnectedSourceRules () {
        const rules = super.getConnectedSourceRules()
        const notAsTarget = {
          message: '',
          validate: () => false
        }
        rules.push(notAsTarget)
        return rules
      }
    }
    return {
      view: EndNode,
      model: EndNodeModel
    }
  })
}
