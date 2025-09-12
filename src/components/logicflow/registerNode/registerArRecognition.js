import Vue from 'vue'
import ArRecognition from './view/base/node.vue'
import { initNodeSize } from './base/nodeSize'
export default function registerArRecognition(lf) {
  lf.register('ar_recognition', ({ HtmlNode, HtmlNodeModel }) => {
    class ArRecognitionNode extends HtmlNode {
      setHtml(rootEl) {
            const { model } = this.props
        const { properties } = this.props.model;
        const el = document.createElement('div');
        rootEl.innerHTML = '';
        rootEl.appendChild(el);
        const Profile = Vue.extend({
          render: function (h) {
            return h(ArRecognition, {
              props: {
                ...properties,
                 id: model.id
              },
              on: {
                'copy-event': (type) => {
                  console.log('copy-event', type)
                },
                'transform-event': (type) => {
                  console.log('transform-event', type)
                },
                'delete-event': (type) => {
                  console.log('delete-event', type)
                }
              }
            })
          }
        })
        new Profile().$mount(el)
      }
    }
    class ArRecognitionNodeModel extends HtmlNodeModel {
      initNodeData(data) {
        super.initNodeData(data)
        this.text.editable = false
        const { width, height, anchorsOffset } = initNodeSize()
        this.width = width
        this.height = height
        this.anchorsOffset = anchorsOffset
      }

      getConnectedTargetRules() {
        const rules = super.getConnectedTargetRules()
        const notAsTarget = {
          message: '不能自己连接自己',
          validate: (source, target) => {
            const rus = source.id == target.id;
            return !rus
          }
        }

        rules.push(notAsTarget)
        return rules
      }
    }
    return {
      view: ArRecognitionNode,
      model: ArRecognitionNodeModel
    }
  })
}
